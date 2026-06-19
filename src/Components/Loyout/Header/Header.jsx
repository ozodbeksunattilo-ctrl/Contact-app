import React, { useState } from "react";

function Header() {
  return (
    <>
      <div className="navbar bg-base-100 shadow-sm max-w-[1800px] mx-auto">
        <div className="flex-1">
          <a className="btn btn-ghost text-xl">Counter Apps</a>
        </div>
        <div className="flex-none">
          <ul className="menu menu-horizontal px-1">
            <li className="text-[17px]">
              <a>Servis</a>
            </li>
            <li>
              <details>
                <summary className="text-[17px]">Marketing</summary>
                <ul className="bg-base-100 rounded-t-none p-2">
                  <li className="text-[17px]" className="text-[17px]">
                    <a>Contact</a>
                  </li>
                  <li className="text-[17px]">
                    <a>Jobs</a>
                  </li>
                </ul>
              </details>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}

export default Header;
