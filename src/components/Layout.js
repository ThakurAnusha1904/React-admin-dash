import React from 'react'
import Content from './Content';
import Navbar from './Navbar';
import Setting from './Setting';
import Sidebar from './Sidebar';
export default function Layout() {
  return (
    <div>
      <div className="container-scroller">
      {/* <!-- partial:partials/_sidebar.html --> */}
      <Sidebar/>
      {/* <!-- partial --> */}
      <div className="container-fluid page-body-wrapper">
        {/* <!-- partial:partials/_settings-panel.html --> */}
        <Setting/>
        {/* <!-- partial --> */}
        {/* <!-- partial:partials/_navbar.html --> */}
        <Navbar/>
        {/* <!-- partial --> */}
        <Content/>
        {/* <!-- main-panel ends --> */}
      </div>
      {/* <!-- page-body-wrapper ends --> */}
    </div>
    </div>
  )
}
