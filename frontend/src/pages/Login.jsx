function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
      
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-80">
        
        <h2 className="text-2xl font-bold text-center mb-6">
          Student Login
        </h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full mb-4 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full mb-4 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
        />

        <button className="w-full bg-purple-600 text-white py-2 rounded-lg hover:scale-105 transition transform">
          Login
        </button>

      </div>

    </div>
  );
}

export default Login;