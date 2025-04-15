import hosn1 from "../img/project-1.jpg"
import hosn2 from "../img/project-2.jpg"

const projectData = [
    {
      id: "tab-pane-1",
      link:"buildings",
      title: "01. Buildings",
      image: "img/project-1.jpg",
      heading: "25 Years Of Experience In Architecture Industry",
      description:
        "Tempor erat elitr rebum at clita. Diam dolor diam ipsum sit. Aliqu diam amet diam et eos. Clita erat ipsum et lorem et sit, sed stet lorem sit clita duo justo magna dolore erat amet",
      features: ["Design Approach", "Innovative Solutions", "Project Management"],
       projects: [
        {
          id: 1,
          title: "AL HOSN 440 Residential Tower",
          list: `
            <li>Scope: Full Design Consultant Enabling works</li>
            <li>Client: Gamma Real Estate Built Up</li>
            <li>Area: 15,000m²</li>
            <li>Start Date: 2007</li>
            <li>Project Duration: 24 months</li>`,
            images:[{
              src:hosn1,
              alt:"al-hosn-1"
            },
            {
              src:hosn2,
              alt:"al-hosn-2"
            }],
          description: `
            <p>Rising in the heart of Beirut, this 27-story residential tower embodies a fusion of modern architecture and functionality. Supported by three basement levels, the development is further enhanced by a swimming pool and an attractive external landscaping.</p>
            <p>Our scope of work encompassed the full design of structural, civil, mechanical, electrical, and external works, ensuring a cohesive and technically sound execution. In addition to our design responsibilities, we meticulously prepared tender documents and technical specifications, establishing a structured framework for efficient project delivery.</p>
            <p>Beyond design and problem-solving, we were entrusted as Consultants and Contract Administrators for the enabling works. One of the challenges we encountered then lay in excavating adjacent to a 100-year-old building with extensive landscaping. The complexity was further heightened when cavities were discovered at the bottom of the excavation during probing. To secure a stable foundation, we implemented specialized filling techniques, reinforcing the ground to ensure structural integrity and long-term safety.</p>`
        },
        {
          id: 2,
          title: "Bahri Gardens II Tower",
          list: `
            <li>Raouche – Beirut, Lebanon</li>
            <li>Scope: Owner Representative</li>
            <li>Client: Rawche Palm</li>
            <li>Consultant: Said Jazairi</li>
            <li>Built Up Area: 18,000m²</li>
            <li>Start Date: 2010</li>
            <li>Project Duration: 36 months</li>`,
          description: `
            <p>Situated just a few hundred meters from Le Dix Boutique Hotel, this 25-story residential tower stands as a modern architectural statement rise that offers residents a breathtaking view of the Mediterranean Sea, combining convenience and elegance. Supported by three basement levels that accommodate technical rooms, a gym, a car park, and cellars, the high-rise building is complemented by an adjacent two-story independent structure designed to house premium retail spaces and a swimming pool, enhancing the overall lifestyle experience.</p>
            <p>Our role was to act as the Owner’s representative ensuring execution remained within the pre-agreed budget and construction period, playing a key role in achieving coordination between the Owner, Consultant, and Contractor.</p>`
        },
        {
          id: 3,
          title: "Belle Vue Residential Compound",
          list: `
            <li>Kinshasa, Congo</li>
            <li>Scope: Full Design</li>
            <li>Client: Societe des Travaux du Congo</li>
            <li>Built Up Area: 22,000m²</li>
            <li>Start Date: 2011</li>
            <li>Project Duration: 24 months</li>
            <li>Project Cost: $</li>`,
          description: `
            <p>The Belle Vue project is a gated residential community nestled in Kinshasa, Congo. It combines modern living with security and recreational amenities. This exclusive development comprises 101 elegantly designed condominiums integrated with a full range of utility infrastructure and community facilities dedicated to leisure and entertainment.</p>
            <p>Our scope of work encompassed the complete design of architectural, structural, mechanical, and electrical works. In addition, we were responsible for the design of internal roads, infrastructure, and various community amenities, creating a well-connected and functional living environment.</p>
            <p>Beyond the design phase, our role extended to acting as Consultants during the execution and handover process, ensuring that every aspect of the project met the required standards of quality and compliance.</p>`
        },
        {
          id: 4,
          title: "Van Dyke Residences",
          list: `
            <li>Ain Mreisse – Beirut – Lebanon</li>
            <li>Scope: Project Manager</li>
            <li>Client: StruXures</li>
            <li>Built Up Area: 5,900m²</li>
            <li>Start Date: 2015</li>
            <li>Project Duration: 24 months</li>`,
          description: `
            <p>Van Dyke Residences is an impressive 13-story residential building with five basements planned to accommodate essential technical rooms, cellars, and a convenient car park. The project faced a number of challenges stemming from its distinctive characteristics.</p>
            <p>Strict local regulations imposed limitations on working hours, requiring careful scheduling to maintain efficiency without disruption. The compact plot, surrounded by old residential buildings and schools, further complicated construction logistics. Additionally, the only access route—a narrow and bustling street—posed significant constraints on plant deployment and maneuvering of machinery and equipment, making precision and coordination crucial.</p>
            <p>Despite these challenges, the project remained on track through MEC management and close monitoring to meet the deadline and pre-construction budget, subject to the fact that almost all units were sold before and during the enabling works.</p>`
        }
      ]
      
    },
    {
      id: "tab-pane-2",
      link:"hotels",
      title: "02. Hotels",
      image: "img/project-2.jpg",
      heading: "25 Years Of Experience In Architecture Industry",
      description:
        "Tempor erat elitr rebum at clita. Diam dolor diam ipsum sit. Aliqu diam amet diam et eos. Clita erat ipsum et lorem et sit, sed stet lorem sit clita duo justo magna dolore erat amet",
      features: ["Design Approach", "Innovative Solutions", "Project Management"],
         projects: [
        {
          id: 1,
          title: "AL HOSN 440 Residential Tower",
          list: `
            <li>Scope: Full Design Consultant Enabling works</li>
            <li>Client: Gamma Real Estate Built Up</li>
            <li>Area: 15,000m²</li>
            <li>Start Date: 2007</li>
            <li>Project Duration: 24 months</li>`,
            images:[{
              src:hosn1,
              alt:"al-hosn-1"
            },
            {
              src:hosn2,
              alt:"al-hosn-2"
            }],
          description: `
            <p>Rising in the heart of Beirut, this 27-story residential tower embodies a fusion of modern architecture and functionality. Supported by three basement levels, the development is further enhanced by a swimming pool and an attractive external landscaping.</p>
            <p>Our scope of work encompassed the full design of structural, civil, mechanical, electrical, and external works, ensuring a cohesive and technically sound execution. In addition to our design responsibilities, we meticulously prepared tender documents and technical specifications, establishing a structured framework for efficient project delivery.</p>
            <p>Beyond design and problem-solving, we were entrusted as Consultants and Contract Administrators for the enabling works. One of the challenges we encountered then lay in excavating adjacent to a 100-year-old building with extensive landscaping. The complexity was further heightened when cavities were discovered at the bottom of the excavation during probing. To secure a stable foundation, we implemented specialized filling techniques, reinforcing the ground to ensure structural integrity and long-term safety.</p>`
        },
        {
          id: 2,
          title: "Bahri Gardens II Tower",
          list: `
            <li>Raouche – Beirut, Lebanon</li>
            <li>Scope: Owner Representative</li>
            <li>Client: Rawche Palm</li>
            <li>Consultant: Said Jazairi</li>
            <li>Built Up Area: 18,000m²</li>
            <li>Start Date: 2010</li>
            <li>Project Duration: 36 months</li>`,
          description: `
            <p>Situated just a few hundred meters from Le Dix Boutique Hotel, this 25-story residential tower stands as a modern architectural statement rise that offers residents a breathtaking view of the Mediterranean Sea, combining convenience and elegance. Supported by three basement levels that accommodate technical rooms, a gym, a car park, and cellars, the high-rise building is complemented by an adjacent two-story independent structure designed to house premium retail spaces and a swimming pool, enhancing the overall lifestyle experience.</p>
            <p>Our role was to act as the Owner’s representative ensuring execution remained within the pre-agreed budget and construction period, playing a key role in achieving coordination between the Owner, Consultant, and Contractor.</p>`
        },
        {
          id: 3,
          title: "Belle Vue Residential Compound",
          list: `
            <li>Kinshasa, Congo</li>
            <li>Scope: Full Design</li>
            <li>Client: Societe des Travaux du Congo</li>
            <li>Built Up Area: 22,000m²</li>
            <li>Start Date: 2011</li>
            <li>Project Duration: 24 months</li>
            <li>Project Cost: $</li>`,
          description: `
            <p>The Belle Vue project is a gated residential community nestled in Kinshasa, Congo. It combines modern living with security and recreational amenities. This exclusive development comprises 101 elegantly designed condominiums integrated with a full range of utility infrastructure and community facilities dedicated to leisure and entertainment.</p>
            <p>Our scope of work encompassed the complete design of architectural, structural, mechanical, and electrical works. In addition, we were responsible for the design of internal roads, infrastructure, and various community amenities, creating a well-connected and functional living environment.</p>
            <p>Beyond the design phase, our role extended to acting as Consultants during the execution and handover process, ensuring that every aspect of the project met the required standards of quality and compliance.</p>`
        },
        {
          id: 4,
          title: "Van Dyke Residences",
          list: `
            <li>Ain Mreisse – Beirut – Lebanon</li>
            <li>Scope: Project Manager</li>
            <li>Client: StruXures</li>
            <li>Built Up Area: 5,900m²</li>
            <li>Start Date: 2015</li>
            <li>Project Duration: 24 months</li>`,
          description: `
            <p>Van Dyke Residences is an impressive 13-story residential building with five basements planned to accommodate essential technical rooms, cellars, and a convenient car park. The project faced a number of challenges stemming from its distinctive characteristics.</p>
            <p>Strict local regulations imposed limitations on working hours, requiring careful scheduling to maintain efficiency without disruption. The compact plot, surrounded by old residential buildings and schools, further complicated construction logistics. Additionally, the only access route—a narrow and bustling street—posed significant constraints on plant deployment and maneuvering of machinery and equipment, making precision and coordination crucial.</p>
            <p>Despite these challenges, the project remained on track through MEC management and close monitoring to meet the deadline and pre-construction budget, subject to the fact that almost all units were sold before and during the enabling works.</p>`
        }
      ]
    },



    {
      id: "tab-pane-3",
      link:"special-projects",
      title: "03. Special Projects",
      image: "img/project-3.jpg",
      heading: "25 Years Of Experience In Architecture Industry",
      description:
        "Tempor erat elitr rebum at clita. Diam dolor diam ipsum sit. Aliqu diam amet diam et eos. Clita erat ipsum et lorem et sit, sed stet lorem sit clita duo justo magna dolore erat amet",
      features: ["Design Approach", "Innovative Solutions", "Project Management"],
      projects: [
        {
          id: 1,
          title: "AL HOSN 440 Residential Tower",
          list: `
            <li>Scope: Full Design Consultant Enabling works</li>
            <li>Client: Gamma Real Estate Built Up</li>
            <li>Area: 15,000m²</li>
            <li>Start Date: 2007</li>
            <li>Project Duration: 24 months</li>`,
            images:[{
              src:hosn1,
              alt:"al-hosn-1"
            },
            {
              src:hosn2,
              alt:"al-hosn-2"
            }],
          description: `
            <p>Rising in the heart of Beirut, this 27-story residential tower embodies a fusion of modern architecture and functionality. Supported by three basement levels, the development is further enhanced by a swimming pool and an attractive external landscaping.</p>
            <p>Our scope of work encompassed the full design of structural, civil, mechanical, electrical, and external works, ensuring a cohesive and technically sound execution. In addition to our design responsibilities, we meticulously prepared tender documents and technical specifications, establishing a structured framework for efficient project delivery.</p>
            <p>Beyond design and problem-solving, we were entrusted as Consultants and Contract Administrators for the enabling works. One of the challenges we encountered then lay in excavating adjacent to a 100-year-old building with extensive landscaping. The complexity was further heightened when cavities were discovered at the bottom of the excavation during probing. To secure a stable foundation, we implemented specialized filling techniques, reinforcing the ground to ensure structural integrity and long-term safety.</p>`
        },
        {
          id: 2,
          title: "Bahri Gardens II Tower",
          list: `
            <li>Raouche – Beirut, Lebanon</li>
            <li>Scope: Owner Representative</li>
            <li>Client: Rawche Palm</li>
            <li>Consultant: Said Jazairi</li>
            <li>Built Up Area: 18,000m²</li>
            <li>Start Date: 2010</li>
            <li>Project Duration: 36 months</li>`,
          description: `
            <p>Situated just a few hundred meters from Le Dix Boutique Hotel, this 25-story residential tower stands as a modern architectural statement rise that offers residents a breathtaking view of the Mediterranean Sea, combining convenience and elegance. Supported by three basement levels that accommodate technical rooms, a gym, a car park, and cellars, the high-rise building is complemented by an adjacent two-story independent structure designed to house premium retail spaces and a swimming pool, enhancing the overall lifestyle experience.</p>
            <p>Our role was to act as the Owner’s representative ensuring execution remained within the pre-agreed budget and construction period, playing a key role in achieving coordination between the Owner, Consultant, and Contractor.</p>`
        },
        {
          id: 3,
          title: "Belle Vue Residential Compound",
          list: `
            <li>Kinshasa, Congo</li>
            <li>Scope: Full Design</li>
            <li>Client: Societe des Travaux du Congo</li>
            <li>Built Up Area: 22,000m²</li>
            <li>Start Date: 2011</li>
            <li>Project Duration: 24 months</li>
            <li>Project Cost: $</li>`,
          description: `
            <p>The Belle Vue project is a gated residential community nestled in Kinshasa, Congo. It combines modern living with security and recreational amenities. This exclusive development comprises 101 elegantly designed condominiums integrated with a full range of utility infrastructure and community facilities dedicated to leisure and entertainment.</p>
            <p>Our scope of work encompassed the complete design of architectural, structural, mechanical, and electrical works. In addition, we were responsible for the design of internal roads, infrastructure, and various community amenities, creating a well-connected and functional living environment.</p>
            <p>Beyond the design phase, our role extended to acting as Consultants during the execution and handover process, ensuring that every aspect of the project met the required standards of quality and compliance.</p>`
        },
        {
          id: 4,
          title: "Van Dyke Residences",
          list: `
            <li>Ain Mreisse – Beirut – Lebanon</li>
            <li>Scope: Project Manager</li>
            <li>Client: StruXures</li>
            <li>Built Up Area: 5,900m²</li>
            <li>Start Date: 2015</li>
            <li>Project Duration: 24 months</li>`,
          description: `
            <p>Van Dyke Residences is an impressive 13-story residential building with five basements planned to accommodate essential technical rooms, cellars, and a convenient car park. The project faced a number of challenges stemming from its distinctive characteristics.</p>
            <p>Strict local regulations imposed limitations on working hours, requiring careful scheduling to maintain efficiency without disruption. The compact plot, surrounded by old residential buildings and schools, further complicated construction logistics. Additionally, the only access route—a narrow and bustling street—posed significant constraints on plant deployment and maneuvering of machinery and equipment, making precision and coordination crucial.</p>
            <p>Despite these challenges, the project remained on track through MEC management and close monitoring to meet the deadline and pre-construction budget, subject to the fact that almost all units were sold before and during the enabling works.</p>`
        }
      ]
    },
    {
      id: "tab-pane-4",
      link:"infrastructure",
      title: "04. Infrastructure",
      image: "img/project-4.jpg",
      heading: "25 Years Of Experience In Architecture Industry",
      description:
        "Tempor erat elitr rebum at clita. Diam dolor diam ipsum sit. Aliqu diam amet diam et eos. Clita erat ipsum et lorem et sit, sed stet lorem sit clita duo justo magna dolore erat amet",
      features: ["Design Approach", "Innovative Solutions", "Project Management"],
      projects: [
        {
          id: 1,
          title: "AL HOSN 440 Residential Tower",
          list: `
            <li>Scope: Full Design Consultant Enabling works</li>
            <li>Client: Gamma Real Estate Built Up</li>
            <li>Area: 15,000m²</li>
            <li>Start Date: 2007</li>
            <li>Project Duration: 24 months</li>`,
            images:[{
              src:hosn1,
              alt:"al-hosn-1"
            },
            {
              src:hosn2,
              alt:"al-hosn-2"
            }],
          description: `
            <p>Rising in the heart of Beirut, this 27-story residential tower embodies a fusion of modern architecture and functionality. Supported by three basement levels, the development is further enhanced by a swimming pool and an attractive external landscaping.</p>
            <p>Our scope of work encompassed the full design of structural, civil, mechanical, electrical, and external works, ensuring a cohesive and technically sound execution. In addition to our design responsibilities, we meticulously prepared tender documents and technical specifications, establishing a structured framework for efficient project delivery.</p>
            <p>Beyond design and problem-solving, we were entrusted as Consultants and Contract Administrators for the enabling works. One of the challenges we encountered then lay in excavating adjacent to a 100-year-old building with extensive landscaping. The complexity was further heightened when cavities were discovered at the bottom of the excavation during probing. To secure a stable foundation, we implemented specialized filling techniques, reinforcing the ground to ensure structural integrity and long-term safety.</p>`
        },
        {
          id: 2,
          title: "Bahri Gardens II Tower",
          list: `
            <li>Raouche – Beirut, Lebanon</li>
            <li>Scope: Owner Representative</li>
            <li>Client: Rawche Palm</li>
            <li>Consultant: Said Jazairi</li>
            <li>Built Up Area: 18,000m²</li>
            <li>Start Date: 2010</li>
            <li>Project Duration: 36 months</li>`,
          description: `
            <p>Situated just a few hundred meters from Le Dix Boutique Hotel, this 25-story residential tower stands as a modern architectural statement rise that offers residents a breathtaking view of the Mediterranean Sea, combining convenience and elegance. Supported by three basement levels that accommodate technical rooms, a gym, a car park, and cellars, the high-rise building is complemented by an adjacent two-story independent structure designed to house premium retail spaces and a swimming pool, enhancing the overall lifestyle experience.</p>
            <p>Our role was to act as the Owner’s representative ensuring execution remained within the pre-agreed budget and construction period, playing a key role in achieving coordination between the Owner, Consultant, and Contractor.</p>`
        },
        {
          id: 3,
          title: "Belle Vue Residential Compound",
          list: `
            <li>Kinshasa, Congo</li>
            <li>Scope: Full Design</li>
            <li>Client: Societe des Travaux du Congo</li>
            <li>Built Up Area: 22,000m²</li>
            <li>Start Date: 2011</li>
            <li>Project Duration: 24 months</li>
            <li>Project Cost: $</li>`,
          description: `
            <p>The Belle Vue project is a gated residential community nestled in Kinshasa, Congo. It combines modern living with security and recreational amenities. This exclusive development comprises 101 elegantly designed condominiums integrated with a full range of utility infrastructure and community facilities dedicated to leisure and entertainment.</p>
            <p>Our scope of work encompassed the complete design of architectural, structural, mechanical, and electrical works. In addition, we were responsible for the design of internal roads, infrastructure, and various community amenities, creating a well-connected and functional living environment.</p>
            <p>Beyond the design phase, our role extended to acting as Consultants during the execution and handover process, ensuring that every aspect of the project met the required standards of quality and compliance.</p>`
        },
        {
          id: 4,
          title: "Van Dyke Residences",
          list: `
            <li>Ain Mreisse – Beirut – Lebanon</li>
            <li>Scope: Project Manager</li>
            <li>Client: StruXures</li>
            <li>Built Up Area: 5,900m²</li>
            <li>Start Date: 2015</li>
            <li>Project Duration: 24 months</li>`,
          description: `
            <p>Van Dyke Residences is an impressive 13-story residential building with five basements planned to accommodate essential technical rooms, cellars, and a convenient car park. The project faced a number of challenges stemming from its distinctive characteristics.</p>
            <p>Strict local regulations imposed limitations on working hours, requiring careful scheduling to maintain efficiency without disruption. The compact plot, surrounded by old residential buildings and schools, further complicated construction logistics. Additionally, the only access route—a narrow and bustling street—posed significant constraints on plant deployment and maneuvering of machinery and equipment, making precision and coordination crucial.</p>
            <p>Despite these challenges, the project remained on track through MEC management and close monitoring to meet the deadline and pre-construction budget, subject to the fact that almost all units were sold before and during the enabling works.</p>`
        }
      ]
    },
  ];

  export default projectData
