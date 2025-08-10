import React from "react";
import '../App.css';

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile Navbar - Only visible on small screens */}
      <nav className="lg:hidden fixed top-0 left-0 right-0 bg-white shadow-md z-50 px-4 py-3">
        <div className="flex justify-between items-center h-10">
          <button className="p-2">
           

          <div className="navbar bg-base-100 h-full">
  <div className="navbar-start">
    
  <div className="dropdown font-primary">
  <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-5 w-5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M4 6h16M4 12h16M4 18h7"
      />
    </svg>
  </div>
  <ul
    tabIndex={0}
    className="menu menu-sm dropdown-content bg-base-100 rounded-box z-10 mt-3 w-52 p-2 shadow"
  >
    <li>
      <a>MAIN MENU</a>
      <ul className="ml-4"> 
        <li><a href="#">Messages</a></li>
        <li><a href="#">Analytics</a></li>
        <li><a href="#">Transactions</a></li>
        <li><a href="#">Payment</a></li>
      </ul>
    </li>
    <li>
      <a>ACCOUNT MANAGEMENT</a>
      <ul className="ml-4">
        <li><a href="#">Activity</a></li>
        <li><a href="#">Balance</a></li>
        <li><a href="#">Spending</a></li>
        <li><a href="#">Refund</a></li>
      </ul>
    </li>
    
    <li>
      <a>ACCOUNT SETTING</a>
      <ul className="ml-4">
        <li><a href="#">Setting</a></li>
        <li><a href="#">Log Out</a></li>
      </ul>
    </li>

  </ul>
</div>



  </div>
 
  <div className="navbar-end">
   
 
  </div>
</div>



          </button>
          <div className="flex items-center gap-2">
            <span className="font-bold">John Doe</span>
            <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=2080&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Profile" className="w-8 h-8 rounded-full" />
          </div>
        </div>
      </nav>

      <div className="flex flex-col lg:flex-row min-h-screen pt-[60px] lg:pt-0">
        {/* Sidebar - First Column */}
        <aside className="hidden lg:block w-[250px] bg-white p-6  fixed h-screen overflow-y-auto">
          {/* Profile Section */}
          <div className="flex items-center gap-4 mb-8">
            <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=2080&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Profile" className="w-12 h-12 rounded-full" />
            <div>
              <span className="text-sm text-gray-500 font-primary">MANAGER</span>
              <h3 className="font-bold font-primary">John Doe</h3>
              <p className="text-sm text-gray-500 font-primary">johndoe@company.com</p>
            </div>
          </div>

        
  {/* Main Menu */}
  <div className="mb-8 ">
    <h5 className="text-sm font-medium text-gray-500 font-primary mb-4 ">MAIN MENU</h5>
    <div className="space-y-2">
      <a href="#" className="flex items-center font-primary gap-3 p-2 hover:bg-gray-100 rounded">
      <svg  xmlns="http://www.w3.org/2000/svg"  width="24"  height="24"  viewBox="0 0 24 24"  fill="none"  stroke="currentColor"  stroke-width="2"  stroke-linecap="round"  stroke-linejoin="round"  class="icon icon-tabler icons-tabler-outline icon-tabler-message"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M8 9h8" /><path d="M8 13h6" /><path d="M18 4a3 3 0 0 1 3 3v8a3 3 0 0 1 -3 3h-5l-5 3v-3h-2a3 3 0 0 1 -3 -3v-8a3 3 0 0 1 3 -3h12z" /></svg>
        <span >Messages</span>
      </a>
      <a href="#" className="flex items-center font-primary gap-3 p-2 hover:bg-gray-100 rounded">
      <svg  xmlns="http://www.w3.org/2000/svg"  width="24"  height="24"  viewBox="0 0 24 24"  fill="none"  stroke="currentColor"  stroke-width="2"  stroke-linecap="round"  stroke-linejoin="round"  class="icon icon-tabler icons-tabler-outline icon-tabler-brand-google-analytics"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M10 9m0 1.105a1.105 1.105 0 0 1 1.105 -1.105h1.79a1.105 1.105 0 0 1 1.105 1.105v9.79a1.105 1.105 0 0 1 -1.105 1.105h-1.79a1.105 1.105 0 0 1 -1.105 -1.105z" /><path d="M17 3m0 1.105a1.105 1.105 0 0 1 1.105 -1.105h1.79a1.105 1.105 0 0 1 1.105 1.105v15.79a1.105 1.105 0 0 1 -1.105 1.105h-1.79a1.105 1.105 0 0 1 -1.105 -1.105z" /><path d="M5 19m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /></svg>
        <span>Analytics</span>
      </a>
      <a href="#" className="flex items-center font-primary gap-3 p-2 hover:bg-gray-100 rounded">
      <svg  xmlns="http://www.w3.org/2000/svg"  width="24"  height="24"  viewBox="0 0 24 24"  fill="none"  stroke="currentColor"  stroke-width="2"  stroke-linecap="round"  stroke-linejoin="round"  class="icon icon-tabler icons-tabler-outline icon-tabler-transfer"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M20 10h-16l5.5 -6" /><path d="M4 14h16l-5.5 6" /></svg>
        <span>Transactions</span>
      </a>
      <a href="#" className="flex items-center font-primary gap-3 p-2 hover:bg-gray-100 rounded">
      <svg  xmlns="http://www.w3.org/2000/svg"  width="24"  height="24"  viewBox="0 0 24 24"  fill="none"  stroke="currentColor"  stroke-width="2"  stroke-linecap="round"  stroke-linejoin="round"  class="icon icon-tabler icons-tabler-outline icon-tabler-credit-card-pay"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 19h-6a3 3 0 0 1 -3 -3v-8a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v4.5" /><path d="M3 10h18" /><path d="M16 19h6" /><path d="M19 16l3 3l-3 3" /><path d="M7.005 15h.005" /><path d="M11 15h2" /></svg>
        <span>Payment</span>
      </a>
    </div>
  </div>

  {/* Account Management */}
  <div className="mb-8">
    <h5 className="text-sm font-medium text-gray-500 font-primary mb-4">ACCOUNT MANAGEMENT</h5>
    <div className="space-y-2">
      <a href="#" className="flex items-center font-primary gap-3 p-2 hover:bg-gray-100 rounded">
      <svg  xmlns="http://www.w3.org/2000/svg"  width="24"  height="24"  viewBox="0 0 24 24"  fill="none"  stroke="currentColor"  stroke-width="2"  stroke-linecap="round"  stroke-linejoin="round"  class="icon icon-tabler icons-tabler-outline icon-tabler-layers-subtract"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M8 4m0 2a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2z" /><path d="M16 16v2a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2v-8a2 2 0 0 1 2 -2h2" /></svg>
        <span>Activity</span>
      </a>
      <a href="#" className="flex items-center font-primary gap-3 p-2 hover:bg-gray-100 rounded">
      <svg  xmlns="http://www.w3.org/2000/svg"  width="24"  height="24"  viewBox="0 0 24 24"  fill="none"  stroke="currentColor"  stroke-width="2"  stroke-linecap="round"  stroke-linejoin="round"  class="icon icon-tabler icons-tabler-outline icon-tabler-align-box-center-bottom"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M3 19v-14a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2z" /><path d="M11 17h2" /><path d="M9 14h6" /><path d="M10 11h4" /></svg>
        <span>Balance</span>
      </a>
      <a href="#" className="flex items-center font-primary gap-3 p-2 hover:bg-gray-100 rounded">
      <svg  xmlns="http://www.w3.org/2000/svg"  width="24"  height="24"  viewBox="0 0 24 24"  fill="none"  stroke="currentColor"  stroke-width="2"  stroke-linecap="round"  stroke-linejoin="round"  class="icon icon-tabler icons-tabler-outline icon-tabler-home-move"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M9 21v-6a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2" /><path d="M19 12h2l-9 -9l-9 9h2v7a2 2 0 0 0 2 2h5.5" /><path d="M16 19h6" /><path d="M19 16l3 3l-3 3" /></svg>
        <span>Spending</span>
      </a>
      <a href="#" className="flex items-center font-primary gap-3 p-2 hover:bg-gray-100 rounded">
      <svg  xmlns="http://www.w3.org/2000/svg"  width="24"  height="24"  viewBox="0 0 24 24"  fill="none"  stroke="currentColor"  stroke-width="2"  stroke-linecap="round"  stroke-linejoin="round"  class="icon icon-tabler icons-tabler-outline icon-tabler-receipt-refund"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M5 21v-16a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v16l-3 -2l-2 2l-2 -2l-2 2l-2 -2l-3 2" /><path d="M15 14v-2a2 2 0 0 0 -2 -2h-4l2 -2m0 4l-2 -2" /></svg>
        <span>Refund</span>
      </a>
    </div>
  </div>

  {/* Account Settings */}
  <div>
    <h5 className="text-sm font-medium text-gray-500 font-primary mb-4">ACCOUNT SETTINGS</h5>
    <div className="space-y-2">
      <a href="#" className="flex items-center font-primary gap-3 p-2 hover:bg-gray-100 rounded">
      <svg  xmlns="http://www.w3.org/2000/svg"  width="24"  height="24"  viewBox="0 0 24 24"  fill="none"  stroke="currentColor"  stroke-width="2"  stroke-linecap="round"  stroke-linejoin="round"  class="icon icon-tabler icons-tabler-outline icon-tabler-settings"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M10.325 4.317c.426 -1.756 2.924 -1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543 -.94 3.31 .826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756 .426 1.756 2.924 0 3.35a1.724 1.724 0 0 0 -1.066 2.573c.94 1.543 -.826 3.31 -2.37 2.37a1.724 1.724 0 0 0 -2.572 1.065c-.426 1.756 -2.924 1.756 -3.35 0a1.724 1.724 0 0 0 -2.573 -1.066c-1.543 .94 -3.31 -.826 -2.37 -2.37a1.724 1.724 0 0 0 -1.065 -2.572c-1.756 -.426 -1.756 -2.924 0 -3.35a1.724 1.724 0 0 0 1.066 -2.573c-.94 -1.543 .826 -3.31 2.37 -2.37c1 .608 2.296 .07 2.572 -1.065z" /><path d="M9 12a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" /></svg>
        <span>Settings</span>
      </a>
      <a href="#" className="flex items-center font-primary gap-3 p-2 hover:bg-gray-100 rounded">
      <svg  xmlns="http://www.w3.org/2000/svg"  width="24"  height="24"  viewBox="0 0 24 24"  fill="none"  stroke="currentColor"  stroke-width="2"  stroke-linecap="round"  stroke-linejoin="round"  class="icon icon-tabler icons-tabler-outline icon-tabler-logout"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M14 8v-2a2 2 0 0 0 -2 -2h-7a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h7a2 2 0 0 0 2 -2v-2" /><path d="M9 12h12l-3 -3" /><path d="M18 15l3 -3" /></svg>
        <span>Log Out</span>
      </a>
    </div>
  </div>


        </aside>

        {/* Main Content - Second Column */}
        <main className="flex-1 p-4 lg:p-6 lg:ml-[250px]">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            <div className="bg-white p-6 rounded-xl font-primary border-1 border-[#DFDFDF]">
              <h3>Balance</h3>
              <p className="text-3xl font-bold font-primary mb-2">$ 23,700</p>
              <p className="text-sm text-gray-500 font-primary">23.1% then last Month</p>
            </div>
            <div className="bg-white p-6 rounded-xl font-primary border-1 border-[#DFDFDF]">
              <h3>Spending</h3>
              <p className="text-3xl font-bold font-primary mb-2">$ 2,000</p>
              <p className="text-sm text-gray-500 font-primary">10.1% then last Month</p>
            </div>
            <div className="bg-white p-6 rounded-xl font-primary border-1 border-[#DFDFDF]">
              <h3>Portfolio</h3>
              <p className="text-3xl font-bold font-primary mb-2">$ 45,000</p>
              <p className="text-sm text-gray-500 font-primary">3.1% then last Month</p>
            </div>
            <div className="bg-white p-6 rounded-xl font-primary border-1 border-[#DFDFDF]">
              <h3>Investment</h3>
              <p className="text-3xl font-bold font-primary mb-2">$ 54,000</p>
              <p className="text-sm text-gray-500 font-primary">14.7% then last Month</p>
            </div>
          </div>

 {/* Spending Section */}
 <div className="mb-6">
            <h3 className="font-medium mb-4 font-primary">Spending</h3>
            <div className="grid grid-cols-3 gap-4 font-primary">
              {[
                { title: 'Home Rent', amount: 240, icon: <svg  xmlns="http://www.w3.org/2000/svg"  width="40"  height="40"  viewBox="0 0 24 24"  fill="none"  stroke="currentColor"  stroke-width="2"  stroke-linecap="round"  stroke-linejoin="round"  class="icon icon-tabler icons-tabler-outline icon-tabler-home"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M5 12l-2 0l9 -9l9 9l-2 0" /><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-7" /><path d="M9 21v-6a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v6" /></svg> },
                { title: 'Gasoline', amount: 120, icon: <svg  xmlns="http://www.w3.org/2000/svg"  width="40"  height="40"  viewBox="0 0 24 24"  fill="none"  stroke="currentColor"  stroke-width="2"  stroke-linecap="round"  stroke-linejoin="round"  class="icon icon-tabler icons-tabler-outline icon-tabler-flame"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 10.941c2.333 -3.308 .167 -7.823 -1 -8.941c0 3.395 -2.235 5.299 -3.667 6.706c-1.43 1.408 -2.333 3.621 -2.333 5.588c0 3.704 3.134 6.706 7 6.706s7 -3.002 7 -6.706c0 -1.712 -1.232 -4.403 -2.333 -5.588c-2.084 3.353 -3.257 3.353 -4.667 2.235" /></svg> },
                { title: 'Internet Bill', amount: 32, icon: <svg  xmlns="http://www.w3.org/2000/svg"  width="40"  height="40"  viewBox="0 0 24 24"  fill="none"  stroke="currentColor"  stroke-width="2"  stroke-linecap="round"  stroke-linejoin="round"  class="icon icon-tabler icons-tabler-outline icon-tabler-cloud-network"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M3 20h7" /><path d="M14 20h7" /><path d="M10 20a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" /><path d="M12 16v2" /><path d="M8 16.004h-1.343c-2.572 -.004 -4.657 -2.011 -4.657 -4.487c0 -2.475 2.085 -4.482 4.657 -4.482c.393 -1.762 1.794 -3.2 3.675 -3.773c1.88 -.572 3.956 -.193 5.444 1c1.488 1.19 2.162 3.007 1.77 4.769h.99c1.913 0 3.464 1.56 3.464 3.486c0 1.927 -1.551 3.487 -3.465 3.487h-2.535" /></svg> }
              ].map(item => (
                <div key={item.title} className="bg-white font-primary p-4 rounded-xl border-1 border-[#DFDFDF]">
                  <span className="text-2xl mb-2 block">{item.icon}</span>
                  <h4 className="font-medium">{item.title}</h4>
                  <p className="text-sm text-gray-500">~${item.amount}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Transactions */}
          <div className="bg-white p-6 rounded-xl border-1 border-[#DFDFDF] mb-6">
  <h3 className="font-medium font-primary mb-4">Recent Transactions</h3>
  <div className="space-y-4">
    <div className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
      <div className="flex items-center gap-3">
      <svg  xmlns="http://www.w3.org/2000/svg"  width="30"  height="30"  viewBox="0 0 24 24"  fill="none"  stroke="currentColor"  stroke-width="2"  stroke-linecap="round"  stroke-linejoin="round"  class="icon icon-tabler icons-tabler-outline icon-tabler-brand-xbox"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" /><path d="M6.5 5c7.72 2.266 10.037 7.597 12.5 12.5" /><path d="M17.5 5c-7.72 2.266 -10.037 7.597 -12.5 12.5" /></svg>
        <div>
          <p className="font-medium font-primary">XBOX</p>
          <p className="text-sm font-primary text-gray-500">Lorem Ipsum is simply dummy text</p>
        </div>
      </div>
      <span className="font-medium font-primary">~$130</span>
    </div>

    <div className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
      <div className="flex items-center gap-3">
      <svg  xmlns="http://www.w3.org/2000/svg"  width="30"  height="30"  viewBox="0 0 24 24"  fill="currentColor"  class="icon icon-tabler icons-tabler-filled icon-tabler-brand-google"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 2a9.96 9.96 0 0 1 6.29 2.226a1 1 0 0 1 .04 1.52l-1.51 1.362a1 1 0 0 1 -1.265 .06a6 6 0 1 0 2.103 6.836l.001 -.004h-3.66a1 1 0 0 1 -.992 -.883l-.007 -.117v-2a1 1 0 0 1 1 -1h6.945a1 1 0 0 1 .994 .89c.04 .367 .061 .737 .061 1.11c0 5.523 -4.477 10 -10 10s-10 -4.477 -10 -10s4.477 -10 10 -10z" /></svg>
        <div>
          <p className="font-medium font-primary">Google</p>
          <p className="text-sm text-gray-500 font-primary">Lorem Ipsum is simply dummy text</p>
        </div>
      </div>
      <span className="font-medium font-primary">~$23</span>
    </div>

    <div className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
      <div className="flex items-center gap-3">
      <svg  xmlns="http://www.w3.org/2000/svg"  width="30"  height="30"  viewBox="0 0 24 24"  fill="none"  stroke="currentColor"  stroke-width="2"  stroke-linecap="round"  stroke-linejoin="round"  class="icon icon-tabler icons-tabler-outline icon-tabler-brand-steam"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M16.5 5a4.5 4.5 0 1 1 -.653 8.953l-4.347 3.009l0 .038a3 3 0 0 1 -2.824 3l-.176 0a3 3 0 0 1 -2.94 -2.402l-2.56 -1.098v-3.5l3.51 1.755a2.989 2.989 0 0 1 2.834 -.635l2.727 -3.818a4.5 4.5 0 0 1 4.429 -5.302z" /><circle cx="16.5" cy="9.5" r="1" fill="currentColor" /></svg>
        <div>
          <p className="font-medium font-primary">Steam</p>
          <p className="text-sm text-gray-500 font-primary">Lorem Ipsum is simply dummy text</p>
        </div>
      </div>
      <span className="font-medium font-primary">~$54</span>
    </div>

    <div className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
      <div className="flex items-center gap-3">
      <svg  xmlns="http://www.w3.org/2000/svg"  width="30"  height="30"  viewBox="0 0 24 24"  fill="currentColor"  class="icon icon-tabler icons-tabler-filled icon-tabler-brand-spotify"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M17 3.34a10 10 0 1 1 -15 8.66l.005 -.324a10 10 0 0 1 14.995 -8.336m-2.168 11.605c-1.285 -1.927 -4.354 -2.132 -6.387 -.777a1 1 0 0 0 1.11 1.664c1.195 -.797 3.014 -.675 3.613 .223a1 1 0 1 0 1.664 -1.11m1.268 -3.245c-2.469 -1.852 -5.895 -2.187 -8.608 -.589a1 1 0 0 0 1.016 1.724c1.986 -1.171 4.544 -.92 6.392 .465a1 1 0 0 0 1.2 -1.6m1.43 -3.048c-3.677 -2.298 -7.766 -2.152 -10.977 -.546a1 1 0 0 0 .894 1.788c2.635 -1.317 5.997 -1.437 9.023 .454a1 1 0 1 0 1.06 -1.696" /></svg>
        <div>
          <p className="font-medium font-primary">Spotify</p>
          <p className="text-sm text-gray-500 font-primary">Lorem Ipsum is simply dummy text</p>
        </div>
      </div>
      <span className="font-medium font-primary">~$89</span>
    </div>

    <div className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
      <div className="flex items-center gap-3">
      <svg  xmlns="http://www.w3.org/2000/svg"  width="30"  height="30"  viewBox="0 0 24 24"  fill="none"  stroke="currentColor"  stroke-width="2"  stroke-linecap="round"  stroke-linejoin="round"  class="icon icon-tabler icons-tabler-outline icon-tabler-brand-twitch"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 5v11a1 1 0 0 0 1 1h2v4l4 -4h5.584c.266 0 .52 -.105 .707 -.293l2.415 -2.414c.187 -.188 .293 -.442 .293 -.708v-8.585a1 1 0 0 0 -1 -1h-14a1 1 0 0 0 -1 1z" /><path d="M16 8l0 4" /><path d="M12 8l0 4" /></svg>
        <div>
          <p className="font-medium">Twitch</p>
          <p className="text-sm text-gray-500 font-primary">Lorem Ipsum is simply dummy text</p>
        </div>
      </div>
      <span className="font-medium font-primary">~$234</span>
    </div>
  </div>
  <button className="mt-4 px-4 py-2 bg-black font-primary text-white rounded-lg hover:bg-gray-50">Read More</button>
</div>


         
        </main>

        {/* Third Column */}
        <aside className="lg:w-[400px] p-4 lg:p-6">
          {/* New Message Card */}
          <div className="bg-white p-6 rounded-xl border-1 border-[#DFDFDF] mb-6">
            <span className="text-sm font-primary text-gray-500">New Message</span>
            <h2 className="text-xl font-primary font-bold mb-2">Lorem Ipsum is simply dummy text</h2>
            <p className="text-gray-600 font-primary mb-4">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum.
            </p>
            <button className="bg-black font-primary text-white px-4 py-2 rounded-lg">Read Now</button>
          </div>

          {/* Previous Messages */}
          <div>
  <h3 className="font-primary font-medium mb-4">Previous Messages</h3>
  <div className="space-y-4">
    <div className="bg-white p-4 rounded-xl border border-[#DFDFDF]">
      <div className="flex justify-between items-start">
        <div className="flex gap-3">
        <svg  xmlns="http://www.w3.org/2000/svg"  width="50"  height="50"  viewBox="0 0 24 24"  fill="currentColor"  class="icon icon-tabler icons-tabler-filled icon-tabler-mail"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M22 7.535v9.465a3 3 0 0 1 -2.824 2.995l-.176 .005h-14a3 3 0 0 1 -2.995 -2.824l-.005 -.176v-9.465l9.445 6.297l.116 .066a1 1 0 0 0 .878 0l.116 -.066l9.445 -6.297z" /><path d="M19 4c1.08 0 2.027 .57 2.555 1.427l-9.555 6.37l-9.555 -6.37a2.999 2.999 0 0 1 2.354 -1.42l.201 -.007h14z" /></svg>
          <div>
            <h4 className="font-primary font-medium">Message 1</h4>
            <p className="font-primary text-sm text-gray-500">
              This is the first hardcoded message for the printing and typesetting industry.
            </p>
          </div>
        </div>
        <button className="p-2 hover:bg-gray-100 rounded-lg">
        <svg  xmlns="http://www.w3.org/2000/svg"  width="24"  height="24"  viewBox="0 0 24 24"  fill="none"  stroke="currentColor"  stroke-width="2"  stroke-linecap="round"  stroke-linejoin="round"  class="icon icon-tabler icons-tabler-outline icon-tabler-external-link"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 6h-6a2 2 0 0 0 -2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-6" /><path d="M11 13l9 -9" /><path d="M15 4h5v5" /></svg>
        </button>
      </div>
    </div>

    <div className="bg-white p-4 rounded-xl border border-[#DFDFDF]">
      <div className="flex justify-between items-start">
        <div className="flex gap-3">
        <svg  xmlns="http://www.w3.org/2000/svg"  width="50"  height="50"  viewBox="0 0 24 24"  fill="currentColor"  class="icon icon-tabler icons-tabler-filled icon-tabler-mail"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M22 7.535v9.465a3 3 0 0 1 -2.824 2.995l-.176 .005h-14a3 3 0 0 1 -2.995 -2.824l-.005 -.176v-9.465l9.445 6.297l.116 .066a1 1 0 0 0 .878 0l.116 -.066l9.445 -6.297z" /><path d="M19 4c1.08 0 2.027 .57 2.555 1.427l-9.555 6.37l-9.555 -6.37a2.999 2.999 0 0 1 2.354 -1.42l.201 -.007h14z" /></svg>
          <div>
            <h4 className="font-primary font-medium">Message 2</h4>
            <p className="font-primary text-sm text-gray-500">
              This is the second hardcoded message for the printing and typesetting industry.
            </p>
          </div>
        </div>
        <button className="p-2 hover:bg-gray-100 rounded-lg">
        <svg  xmlns="http://www.w3.org/2000/svg"  width="24"  height="24"  viewBox="0 0 24 24"  fill="none"  stroke="currentColor"  stroke-width="2"  stroke-linecap="round"  stroke-linejoin="round"  class="icon icon-tabler icons-tabler-outline icon-tabler-external-link"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 6h-6a2 2 0 0 0 -2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-6" /><path d="M11 13l9 -9" /><path d="M15 4h5v5" /></svg>
        </button>
      </div>
    </div>

    <div className="bg-white p-4 rounded-xl border border-[#DFDFDF]">
      <div className="flex justify-between items-start">
        <div className="flex gap-3">
        <svg  xmlns="http://www.w3.org/2000/svg"  width="50"  height="50"  viewBox="0 0 24 24"  fill="currentColor"  class="icon icon-tabler icons-tabler-filled icon-tabler-mail"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M22 7.535v9.465a3 3 0 0 1 -2.824 2.995l-.176 .005h-14a3 3 0 0 1 -2.995 -2.824l-.005 -.176v-9.465l9.445 6.297l.116 .066a1 1 0 0 0 .878 0l.116 -.066l9.445 -6.297z" /><path d="M19 4c1.08 0 2.027 .57 2.555 1.427l-9.555 6.37l-9.555 -6.37a2.999 2.999 0 0 1 2.354 -1.42l.201 -.007h14z" /></svg>
          <div>
            <h4 className="font-primary font-medium">Message 3</h4>
            <p className="font-primary text-sm text-gray-500">
              This is the third hardcoded message for the printing and typesetting industry.
            </p>
          </div>
        </div>
        <button className="p-2 hover:bg-gray-100 rounded-lg">
        <svg  xmlns="http://www.w3.org/2000/svg"  width="24"  height="24"  viewBox="0 0 24 24"  fill="none"  stroke="currentColor"  stroke-width="2"  stroke-linecap="round"  stroke-linejoin="round"  class="icon icon-tabler icons-tabler-outline icon-tabler-external-link"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 6h-6a2 2 0 0 0 -2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-6" /><path d="M11 13l9 -9" /><path d="M15 4h5v5" /></svg>
        </button>
      </div>
    </div>
  </div>
</div>

        </aside>
      </div>
    </div>
  );
}
