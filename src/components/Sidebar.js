import React from 'react'

export default function Sidebar() {
  return (
    <div>
      <nav className="sidebar sidebar-offcanvas" id="sidebar">
        <ul className="nav">
          <li className="nav-item nav-profile border-bottom">
            <a href="#" className="nav-link flex-column">
              <div className="nav-profile-image">
                <img src="/assets/images/faces/face1.jpg" alt="profile" />
                {/* <!--change to offline or busy as needed--> */}
              </div>
              <div className="nav-profile-text d-flex ms-0 mb-3 flex-column">
                <span className="font-weight-semibold mb-1 mt-2 text-center">Anusha Thakur</span>
                <span className="text-secondary icon-sm text-center">E683430</span>
              </div>
            </a>
          </li>
          <li className="nav-item pt-3">
            <a className="nav-link d-block" href="index.html">
              <img className="sidebar-brand-logo" src="/assets/images/ss_logo_with_name-removebg-preview.png"  width="160" height="80" alt="" />
              <img className="sidebar-brand-logomini" src="/assets/images/ss_blue_logo.jpg"  width="30" height="30" alt="" />

            </a>
            <form className="d-flex align-items-center" action="#">
              <div className="input-group">
                <div className="input-group-prepend">
                  <i className="input-group-text border-0 mdi mdi-magnify"></i>
                </div>
                <input type="text" className="form-control border-0" placeholder="Search" />
              </div>
            </form>
          </li>
          <hr></hr>
          <li className="pt-2 pb-1">
          </li>
          <li className="nav-item">
            <a className="nav-link" href="index.html">
              <i className="mdi mdi-compass-outline menu-icon"></i>
              <span className="menu-title">Dashboard</span>
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link" data-bs-toggle="collapse" href="#ui-basic" aria-expanded="false" aria-controls="ui-basic">
              <i className="mdi mdi-crosshairs-gps menu-icon"></i>
              <span className="menu-title">UI Elements</span>
              <i className="menu-arrow"></i>
            </a>
            <div className="collapse" id="ui-basic">
              <ul className="nav flex-column sub-menu">
                <li className="nav-item">
                  <a className="nav-link" href="pages/ui-features/buttons.html">Buttons</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="pages/ui-features/dropdowns.html">Dropdowns</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="pages/ui-features/typography.html">Typography</a>
                </li>
              </ul>
            </div>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="pages/icons/mdi.html">
              <i className="mdi mdi-contacts menu-icon"></i>
              <span className="menu-title">Icons</span>
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="pages/forms/basic_elements.html">
              <i className="mdi mdi-format-list-bulleted menu-icon"></i>
              <span className="menu-title">Forms</span>
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="pages/charts/chartjs.html">
              <i className="mdi mdi-chart-bar menu-icon"></i>
              <span className="menu-title">Charts</span>
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="pages/tables/basic-table.html">
              <i className="mdi mdi-table-large menu-icon"></i>
              <span className="menu-title">Tables</span>
            </a>
          </li>
          <li className="nav-item pt-3">
            <a className="nav-link" href="http://bootstrapdash.com/demo/plus-free/documentation/documentation.html" target="_blank">
              <i className="mdi mdi-file-document-box menu-icon"></i>
              <span className="menu-title">Documentation</span>
            </a>
          </li>
        </ul>
      </nav>
    </div>
  )
}
