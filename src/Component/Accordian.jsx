import React, { useEffect, useState } from "react";
import "../App.css";
import { FaChevronRight } from "react-icons/fa6";
import { FaChevronDown } from "react-icons/fa6";
const data = [];
const Accordian = ({ data }) => {
  const [isActive, setIsActive] = useState("");

  return (
    <div>
      {data.length > 0 &&
        data.map((val) => {
          return (
            <div
              className="accordian-title"
              key={val?.faqid}
              onClick={() => {
                setIsActive(val?.faqid);
              }}
            >
              <div
                className={`accordian-inner-container ${
                  isActive === val?.faqid ? "active-accoedion-task" : ""
                }`}
              >
                <div style={{ padding: "15px" }}>{val?.faqtitle}</div>
                <div style={{ marginRight: "10px" }}>
                  {isActive === val?.faqid ? (
                    <FaChevronDown color="#666666" />
                  ) : (
                    <FaChevronRight color="#666666" />
                  )}
                </div>
              </div>
              <div
                style={{
                  padding: "15px",
                  display: isActive === val?.faqid ? "block" : "none",
                }}
              >
                <p style={{ margin: 0 }}>{val?.faqcontent}</p>
              </div>
            </div>
          );
        })}
    </div>
  );
};

export default Accordian;
