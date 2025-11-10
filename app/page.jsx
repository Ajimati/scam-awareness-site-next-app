import FaceSeekWidget from "../components/FaceSeekWidget";

const REF = process.env.NEXT_PUBLIC_FACESEEK_REF || "YOURCODE";

export default function Page() {
  return (
    <main style={{ maxWidth: 720, margin: "2rem auto", padding: "0 1rem" }}>
      <h1>Spot a romance scam early</h1>
      <p>Scammers borrow photos of real people. A quick reverse face search is one of the cheapest checks you can make.</p>
      <FaceSeekWidget kind="face" refCode={REF} />
      <p><small>Report scams to the platform and your local fraud service; do not confront the scammer.</small></p>
    </main>
  );
}
