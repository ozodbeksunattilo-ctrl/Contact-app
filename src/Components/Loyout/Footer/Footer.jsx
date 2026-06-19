import React from "react";

function Footer() {
  return (
    <>
      <footer className="footer sm:footer-horizontal bg-base-200 text-base-content p-10  ">
        <nav>
          <h6 className="footer-title text-[20px]">Services</h6>
          <a className="link link-hover text-[17px]">Branding</a>
          <a className="link link-hover text-[17px]">Design</a>
          <a className="link link-hover text-[17px]">Marketing</a>
          <a className="link link-hover text-[17px]">Advertisement</a>
        </nav>
        <nav>
          <h6 className="footer-title text-[20px]">Company</h6>
          <a className="link link-hover text-[17px]">About us</a>
          <a className="link link-hover text-[17px]">Contact</a>
          <a className="link link-hover text-[17px]">Jobs</a>
          <a className="link link-hover text-[17px]">Press kit</a>
        </nav>
        <nav>
          <h6 className="footer-title text-[20px]">Legal</h6>
          <a className="link link-hover text-[17px]">Terms of use</a>
          <a className="link link-hover text-[17px]">Privacy policy</a>
          <a className="link link-hover text-[17px]">Cookie policy</a>
        </nav>
        <form>
          <h6 className="footer-title text-[20px]">Newsletter</h6>
          <fieldset className="w-80">
            <label className="text-[17px]">Enter your email address</label>
            <div className="join">
              <input
                type="text"
                placeholder="username@site.com"
                className="input input-bordered join-item py-[15px] px-[30px] mt-[10px] "
              />
              <button className="btn btn-primary join-item mt-[10px] py-[10px] px-[20px]">
                Subscribe
              </button>
            </div>
          </fieldset>
        </form>
      </footer>
    </>
  );
}

export default Footer;
