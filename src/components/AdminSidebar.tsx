import Link from 'next/link';

const AdminSidebar = () => {
  return (
    <div className="w-64 bg-gray-900 text-white min-h-screen p-4">
      <h2 className="text-2xl font-bold font-serif text-gold mb-8 text-center">Admin Panel</h2>
      <nav className="space-y-2">
        <Link href="/admin/dashboard" className="block px-4 py-2 rounded hover:bg-gray-800 hover:text-gold transition-colors">
          Dashboard
        </Link>
        <Link href="/admin/categories" className="block px-4 py-2 rounded hover:bg-gray-800 hover:text-gold transition-colors">
          Categories
        </Link>
        <Link href="/admin/products" className="block px-4 py-2 rounded hover:bg-gray-800 hover:text-gold transition-colors">
          Products
        </Link>
        <Link href="/admin/orders" className="block px-4 py-2 rounded hover:bg-gray-800 hover:text-gold transition-colors">
          Orders
        </Link>
        <button 
          onClick={() => {
            localStorage.removeItem('userInfo');
            window.location.href = '/admin/login';
          }}
          className="block w-full text-left px-4 py-2 rounded hover:bg-gray-800 text-red-400 hover:text-red-300 transition-colors mt-8"
        >
          Logout
        </button>
      </nav>
    </div>
  );
};

export default AdminSidebar;
