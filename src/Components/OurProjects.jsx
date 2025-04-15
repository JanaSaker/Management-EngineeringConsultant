import React, { useState } from "react";
import { Link } from "react-router-dom";
import projectData from "../data"


const OurProjects = () => {
  const [activeTab, setActiveTab] = useState("tab-pane-1");

  return (
    <div className="container-xxl project py-5">
      <div className="container">
        <div className="text-center mx-auto mb-5" style={{ maxWidth: "600px" }}>
          <h4 className="section-title">Our Projects</h4>
          <h1 className="display-5 mb-4">Visit Our Latest Projects And Our Innovative Works</h1>
        </div>
        <div className="row g-4">
          <div className="col-lg-4">
            <div className="nav nav-pills d-flex flex-column w-100 h-100">
              {projectData.map((project) => (
                <button
                  key={project.id}
                  className={`nav-link w-100 d-flex align-items-center text-start p-4 mb-4 ${
                    activeTab === project.id ? "active" : ""
                  }`}
                  onClick={() => setActiveTab(project.id)}
                >
                  <h3 className="m-0">{project.title}</h3>
                </button>
              ))}
            </div>
          </div>
          <div className="col-lg-8">
            <div className="tab-content w-100">
              {projectData.map((project) => (
                <div key={project.id} className={`tab-pane fade ${activeTab === project.id ? "show active" : ""}`}>
                  <div className="row g-4">
                    <div className="col-md-6" style={{ minHeight: "350px" }}>
                      <div className="position-relative h-100">
                        <img
                          className="position-absolute img-fluid w-100 h-100"
                          src={project.image}
                          style={{ objectFit: "cover" }}
                          alt={project.title}
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <h1 className="mb-3">{project.heading}</h1>
                      <p className="mb-4">{project.description}</p>
                      {project.features.map((feature, index) => (
                        <p key={index}>
                          <i className="fa fa-check text-primary me-3"></i>
                          {feature}
                        </p>
                      ))}
                      {console.log("project", project.link)}
                      <Link to={`/projects/${ project.link}`} className="btn btn-primary py-3 px-5 text-navy mt-3">
                        Read More
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurProjects;