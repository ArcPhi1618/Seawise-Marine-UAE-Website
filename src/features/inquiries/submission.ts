/** Demo only: no network request, email, or persistence. Replace this before accepting real inquiries. */
export async function submitDemoInquiry(): Promise<string> {
  await new Promise((resolve) => setTimeout(resolve, 600));
  return `SWM-INQ-${Math.floor(1000 + Math.random() * 9000)}`;
}
