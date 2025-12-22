// app/profile/page.tsx

export default function Profile() {
  const user = {
    name: "Aiswarya",
    email: "aiswarya@example.com",
    phone: "+49 123 456 789",
    address: "Frankfurt, Germany",
    avatar: "https://i.pravatar.cc/150?img=47",
  };

  const stats = [
    { label: "Orders", value: 12 },
    { label: "Wishlist", value: 5 },
    { label: "Cart Items", value: 3 },
  ];

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="bg-white p-6 rounded-xl shadow-md flex items-center gap-6">
          <img
            src={user.avatar}
            alt="avatar"
            className="w-24 h-24 rounded-full border-4 border-gray-200 object-cover"
          />
          <div>
            <h1 className="text-2xl font-bold">{user.name}</h1>
            <p className="text-gray-600">{user.email}</p>
            <button className="mt-3 px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800">
              Edit Profile
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 my-6">
          {stats.map((item) => (
            <div
              key={item.label}
              className="bg-white p-6 rounded-xl shadow text-center"
            >
              <h2 className="text-3xl font-bold">{item.value}</h2>
              <p className="text-gray-600 text-sm">{item.label}</p>
            </div>
          ))}
        </div>

        {/* Details Section */}
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-xl font-semibold mb-4">Personal Information</h2>

          <div className="space-y-4 text-gray-700">
            <div>
              <p className="font-semibold">Email</p>
              <p>{user.email}</p>
            </div>

            <div>
              <p className="font-semibold">Phone</p>
              <p>{user.phone}</p>
            </div>

            <div>
              <p className="font-semibold">Address</p>
              <p>{user.address}</p>
            </div>
          </div>

          <button className="mt-6 px-4 py-2 border border-black rounded-lg hover:bg-black hover:text-white transition">
            Edit Information
          </button>
        </div>
      </div>
    </main>
  );
}
