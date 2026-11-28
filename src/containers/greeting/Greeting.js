import React from "react";
import "./Greeting.css";
import SocialMedia from "../../components/socialMedia/SocialMedia";
import Button from "../../components/button/Button";
import { greeting } from "../../portfolio";
import { Fade } from "react-reveal";
import FeelingProud from "./FeelingProud";

export default function Greeting(props) {
  const theme = props.theme;
  return (
    <Fade bottom duration={2000} distance="40px">
      <div className="greet-main" id="greeting">
        <div className="greeting-main">
          <div className="greeting-text-div">
            <div>
              <span className="greeting-eyebrow">
                <span className="greeting-dot" /> {greeting.availability}
              </span>
              <h1 className="greeting-text">{greeting.title}</h1>
              <h2 className="greeting-role" style={{ color: theme.text }}>
                {greeting.role}
              </h2>
              <p
                className="greeting-text-p subTitle"
                style={{ color: theme.secondaryText }}
              >
                {greeting.subTitle}
              </p>
              <div className="greeting-badges">
                {greeting.highlights.map((h) => (
                  <span className="greeting-badge" key={h}>
                    {h}
                  </span>
                ))}
              </div>
              <SocialMedia theme={theme} />
              <div className="button-greeting-div">
                <Button text="Get in touch" href={greeting.emailLink} />
                <Button
                  text="View experience"
                  href="#/experience"
                  variant="ghost"
                />
              </div>
            </div>
          </div>
          <div className="greeting-image-div">
            <div className="greeting-image-glow" />
            <FeelingProud theme={theme} />
          </div>
        </div>
      </div>
    </Fade>
  );
}
