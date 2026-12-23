"use client";

import Image from "next/image";
import SocialSignup from "../SocialSignup";

const Signin = () => (
  <section className="pb-17.5 pt-17.5 lg:pb-22.5 xl:pb-27.5">
    <div className="mx-auto max-w-[1170px] px-4 sm:px-8 xl:px-0">
      <div className="rounded-3xl bg-white/[0.05]">
        <div className="flex">
          <div className="hidden w-full lg:block lg:w-1/2">
            <div className="relative py-20 pl-17.5 pr-22">
              <h2 className="mb-10 max-w-[292px] text-heading-4 font-bold text-white">
                Unlock the Power of Writing Tool
              </h2>
              <div className="relative aspect-61/50 w-full max-w-[427px]">
                <Image src="/images/signin/sigin.svg" alt="" fill />
              </div>
            </div>
          </div>
          <div className="w-full lg:w-1/2">
            <div className="px-8 py-8 sm:px-20 sm:py-20">
              <SocialSignup />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Signin;
