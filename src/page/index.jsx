import React from "react";
import "./index.css";

export default function Main() {
  return (
    <div className="main-container">
      <div className="flex-row-f">
        <span className="site-name">SITE NAME</span>
        <div className="regroup">
          <div className="mdi-github" />
          <div className="discord" />
          <div className="twitter" />
          <div className="reddit" />
        </div>
        <span className="smart-contracts">Smart Contracts</span>
        <span className="services">Services</span>
        <span className="solutions">Solutions</span>
        <span className="roadmap">Roadmap</span>
        <span className="whitepaper">Whitepaper</span>
      </div>
      <div className="flex-row">
        <span className="the-best-website">THE BEST WEBSITE EVER</span>
        <span className="scalable">Scalable.</span>
      </div>
      <span className="fast-blockchain">
        Our technology performing fast blockchain (120K TPS) and it has
        guaranteed AI-based data security. Proof of Stake, its consensus
        algorithm enables unlimited speeds.
      </span>
      <div className="flex-row-dc">
        <div className="frame">
          <span className="get-started">Get started</span>
        </div>
        <div className="frame-1">
          <span className="read-more">Read more</span>
        </div>
        <div className="z-w-n-b-p">
          <div className="group" />
        </div>
      </div>
    </div>
  );
}
