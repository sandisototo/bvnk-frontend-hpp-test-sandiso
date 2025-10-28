export default function Home() {
  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{ backgroundColor: "#ededed" }}
    >
      <div className="text-center max-w-2xl px-6">
        <h1 className="text-3xl font-bold text-black mb-8">How to use:</h1>
        <div className="text-left space-y-4 text-black">
          <div className="flex items-start">
            <span className="mr-3">-</span>
            <span>
              Generate a uuid via postman (See test instructions on how to
              import the postman pack)
            </span>
          </div>
          <div className="flex items-start">
            <span className="mr-3">-</span>
            <span>
              Navigate to{" "}
              <a
                href="http://localhost:3000/payin/abc-123"
                className="text-blue-600 underline hover:text-blue-800"
                rel="noopener noreferrer"
              >
                http://localhost:3000/payin/abc-123
              </a>{" "}
              and replace abc-123 with the generated uuid in the address bar e.g
              http://localhost:3000/payin/019a2c58-85c7-77da-a58e-e71139ee448d
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
