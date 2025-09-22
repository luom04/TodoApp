import React from "react";

const Footer = ({ completedTaskCount = 0, activeTaskCount = 0 }) => {
  return (
    <footer>
      {" "}
      {completedTaskCount + activeTaskCount > 0 && (
        <div className="text-center">
          <p className="text-muted-foreground text-sm">
            {completedTaskCount > 0 && (
              <span>
                You have completed{" "}
                <strong className="text-success">{completedTaskCount}</strong>{" "}
                tasks.
              </span>
            )}
            {activeTaskCount > 0 && (
              <span>
                {" "}
                You have{" "}
                <strong className="text-info">{activeTaskCount}</strong> active
                tasks.
              </span>
            )}
            {completedTaskCount === 0 && activeTaskCount > 0 && (
              <span>
                {" "}
                Let's start doing{" "}
                <strong className="text-info">{activeTaskCount}</strong> tasks!
              </span>
            )}
          </p>
        </div>
      )}
    </footer>
  );
};

export default Footer;
