
import Link from "next/link";


const DashboardLayout = ({children}) => {
    return (
       <div className="drawer lg:drawer-open">
  <input id="my-drawer-3" type="checkbox" className="drawer-toggle" />
  <div className="drawer-content flex flex-col items-center justify-center">
    {/* Page content here */}
    {children}
    <label htmlFor="my-drawer-3" className="btn drawer-button lg:hidden">
      Open drawer
    </label>
  </div>
  <div className="drawer-side">
    <label htmlFor="my-drawer-3" aria-label="close sidebar" className="drawer-overlay"></label>
    <ul className="menu bg-base-200 min-h-full w-80 p-4">
      {/* Sidebar content here */}
      <li><Link href='/dashboard'>Dashboard</Link></li>
      <li><Link href='/dashboard/apps'>Product</Link></li>
      <li><Link href='/dashboard/apps'>Order</Link></li>
      <li><Link href='/dashboard/apps'>Setting</Link></li>
      <li><Link href='/dashboard/apps'>Stock</Link></li>
      <li><Link href='/dashboard/apps'>Shipping</Link></li>
      <li><Link href='/'>Logout</Link></li>


    </ul>
  </div>
</div>
    );
};

export default DashboardLayout;