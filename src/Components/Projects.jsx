import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import "../../css/style.css";
import { Link } from 'react-router-dom';
import projectData from "../data"; 

function Projects() {
  const { link } = useParams();
  const [filteredProjects, setFilteredProjects] = useState([]);
  const [projectCategory, setProjectCategory] = useState("");

  useEffect(() => {
    // Ensure the page is scrolled to the top immediately when it is entered
    window.scrollTo(0, 0);

    if (link) {
      const foundProject = projectData.find(project => project.link === link);
      console.log("foundProject", foundProject.title);
      if (foundProject) {
        setFilteredProjects(foundProject.projects);
        setProjectCategory(foundProject.title);
      }
    }
  }, [link]);

  return (
    <>
      <div className="container-fluid page-header py-5 mb-5 wow fadeIn" data-wow-delay="0.1s">
        <div className="container py-5">
          <h1 className="display-1 text-white animated slideInDown"> {projectCategory}</h1>
          <nav aria-label="breadcrumb animated slideInDown">
            <ol className="breadcrumb text-uppercase mb-0">
              <li className="breadcrumb-item">
                <Link className="text-white" to="/">Home</Link>
              </li>
              <li className="breadcrumb-item text-primary active" aria-current="page">
                {projectCategory}
              </li>
            </ol>
          </nav>
        </div>
      </div>

      <div className="container-xxl py-5 animated fadeInUp">
        <div className="container projects">
          {filteredProjects.map(project => (
            <div className="row py-5 g-5" key={project.id}>
              {project.id % 2 === 0 ? (
                <>
                  <div className="col-lg-6 wow fadeIn" data-wow-delay="0.5s">
                    <div className="about-img">
                      <img className="img-fluid" src="img/about-1.jpg" alt="About Image 1" />
                      <img className="img-fluid" src="img/about-2.jpg" alt="About Image 2" />
                    </div>
                  </div>
                  <div className="col-lg-6 wow fadeIn" data-wow-delay="0.5s">
                    <h1 className="display-5 mb-4">{project.title}</h1>
                    <ul>
                      <li dangerouslySetInnerHTML={{ __html: project.list }}></li>
                    </ul>
                    <p dangerouslySetInnerHTML={{ __html: project.description }} className="mb-4"></p>
                  </div>
                </>
              ) : (
                <>
                  <div className="col-lg-6 wow fadeIn" data-wow-delay="0.5s">
                    <h1 className="display-5 mb-4">{project.title}</h1>
                    <ul>
                      <li dangerouslySetInnerHTML={{ __html: project.list }}></li>
                    </ul>
                    <p dangerouslySetInnerHTML={{ __html: project.description }} className="mb-4"></p>
                  </div>
                  <div className="col-lg-6 wow fadeIn" data-wow-delay="0.5s">
                    <div className="about-img">
                      <img className="img-fluid" src="img/about-1.jpg" alt="About Image 1" />
                      <img className="img-fluid" src="img/about-2.jpg" alt="About Image 2" />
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
