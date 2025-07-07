import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import "../../css/style.css";
import projectData from "../data";

function Projects() {
  const { link } = useParams();
  const [filteredProjects, setFilteredProjects] = useState([]);
  const [projectCategory, setProjectCategory] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);

    if (link) {
      const foundProject = projectData.find(project => project.link === link);
      if (foundProject) {
        setFilteredProjects(foundProject.projects);
        setProjectCategory(foundProject.title);
      }
    }
  }, [link]);

  return (
    <>
      {/* Page Header */}
      <div className="container-fluid page-header py-3 mb-0 wow fadeIn" data-wow-delay="0.1s">
        <div className="container py-5">
          <h1 className="display-1 text-white animated slideInDown">{projectCategory}</h1>
          <nav aria-label="breadcrumb animated slideInDown">
            {/* <ol className="breadcrumb text-uppercase mb-0">
              <li className="breadcrumb-item">
                <Link className="text-white" to="/">Home</Link>
              </li>
              <li className="breadcrumb-item text-primary active" aria-current="page">
                {projectCategory}
              </li>
            </ol> */}
          </nav>
        </div>
      </div>

      {/* Projects Section */}
      <div className="container-xxl py-0 animated fadeInUp">
        <div className="container projects">
          {filteredProjects.map(project => (
            <div className="row py-5 g-5" key={project.id}>
              {project.id % 2 === 0 ? (
                <>
                  {/* Image left, Text right */}
                  <div className="col-lg-6 wow fadeIn" data-wow-delay="0.5s">
                    <div className="about-img d-flex flex-wrap">
                      {project.images && project.images.map((imageObj, index) => (
                        <img
                          key={index}
                          className="img-fluid me-2 mb-2"
                          src={imageObj.src}
                          alt={`Project ${project.id} Image ${index + 1}`}
                          style={{ maxWidth: "48%", borderRadius: "10px" }}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="col-lg-6 wow fadeIn" data-wow-delay="0.5s">
                    <h1 className="display-5 mb-4">{project.title}</h1>
                    <ul>
                      <li dangerouslySetInnerHTML={{ __html: project.list }}></li>
                    </ul>
                    <div dangerouslySetInnerHTML={{ __html: project.description }} className="mb-4"></div>
                  </div>
                </>
              ) : (
                <>
                  {/* Text left, Image right */}
                  <div className="col-lg-6 wow fadeIn" data-wow-delay="0.5s">
                    <h1 className="display-5 mb-4">{project.title}</h1>
                    <ul>
                      <li dangerouslySetInnerHTML={{ __html: project.list }}></li>
                    </ul>
                    <div dangerouslySetInnerHTML={{ __html: project.description }} className="mb-4"></div>
                  </div>
                  <div className="col-lg-6 wow fadeIn" data-wow-delay="0.5s">
                    <div className="about-img d-flex flex-wrap">
                      {project.images && project.images.map((imageObj, index) => (
                        <img
                          key={index}
                          className="img-fluid me-2 mb-2"
                          src={imageObj.src}
                          alt={`Project ${project.id} Image ${index + 1}`}
                          style={{ maxWidth: "48%", borderRadius: "10px" }}
                        />
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Projects;
