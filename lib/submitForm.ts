export type FormName = "contact" | "demo" | "newsletter" | "careers";

/** Hidden field that people never see; anything filling it in is a bot. */
export const HONEYPOT_FIELD = "contact_reference";

const SCRIPT_URL = process.env.NEXT_PUBLIC_GOOGLE_APPS_SCRIPT_URL;

const ERRORS: Record<string, string> = {
  invalid: "Please check your details and try again.",
  busy: "We’re receiving a lot of submissions. Please try again in an hour.",
};

const readBase64 = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve((reader.result as string).split(",")[1] ?? "");
    reader.onerror = () => reject(new Error("We couldn’t read your file. Please choose it again."));
    reader.readAsDataURL(file);
  });

/**
 * Posts straight from the browser to Google Apps Script, so the site needs no server.
 * Resolves on success; otherwise throws an Error whose message can be shown to the visitor.
 */
export async function submitForm(form: FormName, formData: FormData) {
  if (!SCRIPT_URL) {
    console.error("NEXT_PUBLIC_GOOGLE_APPS_SCRIPT_URL was not set when the site was built");
    throw new Error("This form isn’t available right now. Please try again later.");
  }

  const data: Record<string, string> = {};
  let resume: { name: string; base64: string } | undefined;
  for (const [key, value] of formData) {
    if (typeof value === "string") data[key] = value;
    else resume = { name: value.name, base64: await readBase64(value) };
  }

  let result: { ok: boolean; error?: string };
  try {
    // A plain string body is sent as text/plain, which avoids a CORS preflight.
    // Apps Script can't answer preflights, so don't add a JSON content type here.
    const response = await fetch(SCRIPT_URL, {
      method: "POST",
      body: JSON.stringify({ form, data, resume }),
    });
    result = await response.json();
  } catch {
    throw new Error("We couldn’t send this. Check your connection and try again.");
  }
  if (!result.ok) {
    throw new Error(ERRORS[result.error ?? ""] ?? "We couldn’t send this. Please try again in a moment.");
  }
}
