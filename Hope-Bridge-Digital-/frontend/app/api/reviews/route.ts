import { ApiError, getDb } from "@/lib/server/db";
import { notifyContact } from "@/lib/server/email";
import { body, handler, isEmail, ok, rateLimit, str } from "@/lib/server/http";

/**
 * A visitor's review of an app or book. It is saved with the contact messages
 * (kind: "review"), so it shows in the admin Messages tab. Nothing is published
 * on the website automatically.
 */
export const POST = handler(async (req) => {
  rateLimit(req, "review", 4);
  const b = await body(req);
  const name = str(b.name, 100), email = str(b.email, 254).toLowerCase(), review = str(b.review, 3000);
  const product = str(b.product, 80), role = str(b.role, 40);
  const rating = Math.round(Number(b.rating));
  if (name.length < 2) throw new ApiError(400, "Please enter your name.");
  if (!isEmail(email)) throw new ApiError(400, "Please enter a valid email address.");
  if (!(rating >= 1 && rating <= 5)) throw new ApiError(400, "Please choose a star rating.");
  if (review.length < 10) throw new ApiError(400, "Please write a few words about your experience.");
  if (str(b.website)) return ok(); // honeypot: bots fill this hidden field

  const consent = b.consent === true;
  const stars = "★".repeat(rating) + "☆".repeat(5 - rating);
  const message = `${stars} ${rating} out of 5${product ? ` · ${product}` : ""}\n\n${review}\n\nOK to show on the website: ${consent ? "Yes" : "No"}`;
  const doc = { name, email, message, role: role || "Review", app: product };
  await (await getDb()).collection("contacts").insertOne({ ...doc, kind: "review", rating, review, consent, status: "new", createdAt: new Date() });
  notifyContact(doc);
  return ok({ ok: true }, 201);
});
