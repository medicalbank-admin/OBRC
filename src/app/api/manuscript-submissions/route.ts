import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_FILE_SIZE = 20 * 1024 * 1024;
const ALLOWED_TYPES = new Map([
  ["application/pdf", "pdf"],
  ["application/vnd.openxmlformats-officedocument.wordprocessingml.document", "docx"]
]);

function clean(value: FormDataEntryValue | null, max = 10000) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function validEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && value.length <= 254;
}

export async function POST(request: Request) {
  let supabase: ReturnType<typeof createClient> | null = null;
  let uploadedPath: string | null = null;
  try {
    const form = await request.formData();

    // Honeypot: bots receive a neutral response without creating a record.
    if (clean(form.get("website"), 200)) {
      return NextResponse.json({ ok: true, reference: null });
    }

    const title = clean(form.get("title"), 300);
    const abstract = clean(form.get("abstract"), 10000);
    const articleType = clean(form.get("articleType"), 60);
    const correspondingAuthor = clean(form.get("correspondingAuthor"), 160);
    const email = clean(form.get("email"), 254).toLowerCase();
    const affiliation = clean(form.get("affiliation"), 300);
    const coauthors = clean(form.get("coauthors"), 3000);
    const declarations = form.get("declarations") === "on";
    const originality = form.get("originality") === "on";
    const file = form.get("manuscript");

    const allowedTypes = ["Original Research","Review","Scoping Review","Systematic Review","Case Report","Short Communication","Other"];
    if (title.length < 8 || abstract.length < 50 || correspondingAuthor.length < 2 ||
        !validEmail(email) || affiliation.length < 2 || !allowedTypes.includes(articleType) ||
        !declarations || !originality || !(file instanceof File)) {
      return NextResponse.json({ error: "Please complete all required fields and declarations." }, { status: 400 });
    }

    const extension = ALLOWED_TYPES.get(file.type);
    if (!extension || file.size < 1 || file.size > MAX_FILE_SIZE) {
      return NextResponse.json({ error: "Upload a PDF or DOCX manuscript no larger than 20 MB." }, { status: 400 });
    }
    const bytes = new Uint8Array(await file.arrayBuffer());
    const isPdf = extension === "pdf" && bytes[0] === 0x25 && bytes[1] === 0x50 && bytes[2] === 0x44 && bytes[3] === 0x46;
    const isDocx = extension === "docx" && bytes[0] === 0x50 && bytes[1] === 0x4b && bytes[2] === 0x03 && bytes[3] === 0x04;
    if (!isPdf && !isDocx) {
      return NextResponse.json({ error: "The uploaded file content does not match a supported PDF or DOCX document." }, { status: 400 });
    }

    // Server-only credentials. Never expose the service-role key to the browser.
    const supabaseUrl = process.env.SUPABASE_URL;
    const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!supabaseUrl || !serviceRoleKey) {
      return NextResponse.json({ error: "The submission service is not configured yet. Please try again later." }, { status: 503 });
    }

    supabase = createClient(supabaseUrl, serviceRoleKey, {
      auth: { persistSession: false, autoRefreshToken: false }
    });
    const reference = `OBRC-MAN-${new Date().getUTCFullYear()}-${crypto.randomUUID().slice(0,8).toUpperCase()}`;
    uploadedPath = `incoming/${crypto.randomUUID()}.${extension}`;
    const upload = await supabase.storage.from("obrc-manuscripts").upload(uploadedPath, bytes, {
      contentType: file.type,
      upsert: false
    });
    if (upload.error) {
      uploadedPath = null;
      console.error("OBRC manuscript storage failed:", upload.error.message);
      return NextResponse.json({ error: "The manuscript file could not be stored. Please try again." }, { status: 502 });
    }

    const { error: insertError } = await supabase.from("manuscript_submissions").insert({
      reference_code: reference,
      title,
      abstract,
      article_type: articleType,
      corresponding_author: correspondingAuthor,
      author_email: email,
      affiliation,
      coauthors,
      declarations_confirmed: true,
      originality_confirmed: true,
      file_path: uploadedPath,
      file_name: (file.name.split(/[\\/]/).pop() || "manuscript").replace(/[\u0000-\u001f]/g, "").slice(0, 180),
      status: "received"
    });

    if (insertError) {
      console.error("OBRC submission insert failed:", insertError.message);
      await supabase.storage.from("obrc-manuscripts").remove([uploadedPath]);
      uploadedPath = null;
      return NextResponse.json({ error: "The submission could not be registered. Please try again or contact OBRC support." }, { status: 502 });
    }

    uploadedPath = null;
    return NextResponse.json({ ok: true, reference }, { status: 201 });
  } catch (error) {
    if (supabase && uploadedPath) {
      await supabase.storage.from("obrc-manuscripts").remove([uploadedPath]).catch(() => undefined);
    }
    console.error("OBRC manuscript submission error:", error);
    return NextResponse.json({ error: "An unexpected error occurred. Please try again." }, { status: 500 });
  }
}
