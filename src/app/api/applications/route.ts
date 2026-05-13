import { NextResponse } from "next/server";
import {
  createSupabaseServerClient,
  type SupabaseApplicationInsert,
} from "@/lib/supabase/server";

type ApplicationRequestBody = {
  jobId?: unknown;
  jobTitle?: unknown;
  fullName?: unknown;
  email?: unknown;
  phone?: unknown;
  linkedInUrl?: unknown;
  portfolioUrl?: unknown;
  coverLetter?: unknown;
  cvFileName?: unknown;
};

function readRequiredString(value: unknown) {
  return typeof value === "string" && value.trim().length > 0
    ? value.trim()
    : null;
}

function readOptionalString(value: unknown) {
  return typeof value === "string" && value.trim().length > 0
    ? value.trim()
    : null;
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  let body: ApplicationRequestBody;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const jobId = readRequiredString(body.jobId);
  const jobTitle = readRequiredString(body.jobTitle);
  const fullName = readRequiredString(body.fullName);
  const email = readRequiredString(body.email);
  const phone = readRequiredString(body.phone);
  const cvFileName = readRequiredString(body.cvFileName);

  if (!jobId || !jobTitle || !fullName || !email || !phone || !cvFileName) {
    return NextResponse.json(
      { error: "Missing required application fields." },
      { status: 400 },
    );
  }

  if (!isEmail(email)) {
    return NextResponse.json(
      { error: "Please provide a valid email address." },
      { status: 400 },
    );
  }

  const application: SupabaseApplicationInsert = {
    job_id: jobId,
    job_title: jobTitle,
    full_name: fullName,
    email,
    phone,
    linkedin_url: readOptionalString(body.linkedInUrl),
    portfolio_url: readOptionalString(body.portfolioUrl),
    cover_letter: readOptionalString(body.coverLetter),
    cv_file_name: cvFileName,
    status: "new",
  };

  try {
    const supabase = createSupabaseServerClient();
    const { error } = await supabase.from("applications").insert(application);

    if (error) {
      return NextResponse.json(
        { error: "Unable to submit application." },
        { status: 500 },
      );
    }
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Application service is not configured." },
      { status: 503 },
    );
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
