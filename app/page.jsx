import FaceSeekWidget from "../components/FaceSeekWidget";

const REF = process.env.NEXT_PUBLIC_FACESEEK_REF || "YOURCODE";

export default function Page() {
  return (
    <main style={{ maxWidth: 720, margin: "2rem auto", padding: "0 1rem" }}>
      <h1>Your first image investigation</h1>
      <p>Course notes for tracing where a photo came from, using public tools and clear ethics.</p>
      <FaceSeekWidget kind="ai" refCode={REF} />
      <p><small>Work on your own material or material provided for the course.</small></p>
    </main>
  );
}
