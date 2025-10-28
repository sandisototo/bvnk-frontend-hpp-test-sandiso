export default function ExpiredPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-md overflow-hidden">
        <div className="p-6 text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Payment details expired
          </h1>
          <p className="text-gray-600">
            The payment details for your transaction have expired.
          </p>
        </div>
      </div>
    </div>
  );
}
