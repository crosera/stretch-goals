export default function Home() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-8">Welcome to Stretch Goals</h1>
      <div className="prose max-w-none">
        <p className="text-lg mb-6">
          Your comprehensive guide to stretching and flexibility training. Navigate through our extensive collection
          of stretches and create personalized stretch plans to meet your goals.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
            <h2 className="text-xl font-semibold mb-4">Browse Stretches 🧘</h2>
            <p className="mb-4">
              Explore our comprehensive database of stretches, complete with detailed instructions,
              video demonstrations, and recommended combinations.
            </p>
            <a href="/stretches" className="text-blue-600 hover:text-blue-800">
              View Stretches →
            </a>
          </div>

          <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
            <h2 className="text-xl font-semibold mb-4">Create a Plan 📋</h2>
            <p className="mb-4">
              Design your personalized stretching routine by combining stretches
              that target your specific needs and goals.
            </p>
            <a href="/stretch-plan" className="text-blue-600 hover:text-blue-800">
              Create Plan →
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}