//buildings
import hosn1 from "../src/assets/AlHosn/PHOTO 2.jpg"
import hosn2 from "../src/assets/AlHosn/PHOTO 4.jpg"
import bahri1 from "../src/assets/BahriGarden/PHOTO 8.jpg"
import bahri2 from "../src/assets/BahriGarden/PHOTO 9.jpg"
import belle1 from "../src/assets/BelleVue/PHOTO 4.jpg"
import belle2 from "../src/assets/BelleVue/building.jpg"
import van1 from "../src/assets/VanDyke/PHOTO 4.jpg"
import van2 from "../src/assets/VanDyke/photo 7.jpg"
import acacia1 from './assets/Acacia/Acacia1.jpg'
import acacia2 from './assets/Acacia/Acacia2.jpg'

//hotels
import ledix1 from "../src/assets/LE DIX PHOTOS/PHOTO 1.jpg"
import ledix2 from "../src/assets/LE DIX PHOTOS/PHOTO 3.jpg"
import leroyal1 from "../src/assets/LeRoyalErbil/PHOTO 3.jpg"
import leroyal2 from "../src/assets/LeRoyalErbil/PHOTO 1.jpg"
import leroyaldb1 from "../src/assets/ROYAL DBAYE PHOTO/PHOTO 6.jpg"
import leroyaldb2 from "../src/assets/ROYAL DBAYE PHOTO/PHOTO 4.jpg"
import hilton1 from "../src/assets/HILTON PHOTO/ROOF INDOOR.jpg"
import hilton2 from "../src/assets/HILTON PHOTO/ROOF OUTDOOR.jpg"

//specialproducts
import saleh1 from "../src/assets/SalehBarakat/PHOTO 3.jpg"
import saleh2 from "../src/assets/SalehBarakat/PHOTO 9.jpg"
import debbasHQ1 from "../src/assets/DebasHQ/PHOTO 3.jpg"
import debbasHQ2 from "../src/assets/DebasHQ/PHOTO 4.jpg"
import light1 from "../src/assets/LIGHTING AVENUE PHOTOS/light1.jpg"
import light2 from '../src/assets/LIGHTING AVENUE PHOTOS/light2.jpg'
import brazil1 from "../src/assets/BRAZIL CONSULATE PHOTOS/IMG_0144.jpg"
import brazil2 from '../src/assets/BRAZIL CONSULATE PHOTOS/IMG_0152.jpg'
import ainksour1 from './assets/AinKsour/AinKsour1.jpg'
import ainksour2 from './assets/AinKsour/AinKsour2.jpg'


//infrastructure
import fttx1 from "../src/assets/FTTX PHOTOS/PHOTO 2.jpg";
import fttx2 from "../src/assets/FTTX PHOTOS/PHOTO 8.jpg";
import osp1 from '../src/assets/FTTX PHOTOS/PHOTO 1.jpg';
import osp2 from "../src/assets/FTTX PHOTOS/PHOTO 7.jpg";
import zportal from '../src/assets/zportalscan/zportal1.jpg'
import zportal1 from'../src/assets/zportalscan/zportal3.jpg'

//ourProjects
import home1 from './assets/project-1.jpg';
import home2 from './assets/project-2.jpg';
import home3 from './assets/project-3.jpg';
import home4 from './assets/project-4.jpg';


const projectData = [
    {
      id: "tab-pane-1",
      link:"buildings",
      title: "01. Buildings",
      image: home1,
      heading: "25 Years Of Experience In Architecture Industry",
      description:
      "MEC Consultant has been at the forefront of constructing impactful and enduring buildings that shape the urban landscape. Our portfolio includes residential developments, commercial complexes, educational institutions, and mixed-use buildings—each designed with precision, efficiency, and sustainability in mind. By combining innovative design strategies with advanced engineering solutions, we deliver spaces that meet the evolving needs of modern life while maintaining architectural excellence."

,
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
            },
            {
              src:hosn2,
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
            images:[{
              src:bahri1,
            },
            {
              src:bahri2,
            }],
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
            images:[{
              src:belle1,
            },
            {
              src:belle2,
            }],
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
            images:[{
              src:van1,
            },
            {
              src:van2,
            }],
          description: `
            <p>Van Dyke Residences is an impressive 13-story residential building with five basements planned to accommodate essential technical rooms, cellars, and a convenient car park. The project faced a number of challenges stemming from its distinctive characteristics.</p>
            <p>Strict local regulations imposed limitations on working hours, requiring careful scheduling to maintain efficiency without disruption. The compact plot, surrounded by old residential buildings and schools, further complicated construction logistics. Additionally, the only access route—a narrow and bustling street—posed significant constraints on plant deployment and maneuvering of machinery and equipment, making precision and coordination crucial.</p>
            <p>Despite these challenges, the project remained on track through MEC management and close monitoring to meet the deadline and pre-construction budget, subject to the fact that almost all units were sold before and during the enabling works.</p>`
        },
                {
          id: 5,
          title: "ACACIA RESIDENCES Ashrafieh Beirut – Lebanon",
          list: `
            <li>Ashrafieh Beirut – Lebanon</li>
            <li>Scope: Construction Manager</li>
            <li>Client: StruXures</li>
            <li>Start Date: 2012</li>
            <li>Project Duration: 24 months</li>`,
            images:[{
              src:acacia1,
            },
            {
              src:acacia2,
            }],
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
      image: home2,
      heading: "25 Years Of Experience In Architecture Industry",
      description:
"Hospitality spaces require a delicate balance between comfort, luxury, and operational efficiency—and MEC Consultant excels in delivering all three. We have designed and managed the construction of diverse hotel projects, from coastal resorts and boutique inns to business-class accommodations. Our approach ensures that each hotel project is both architecturally striking and functionally exceptional, tailored to provide memorable guest experiences.",      features: ["Design Approach", "Innovative Solutions", "Project Management"],
         projects: [
        {
          id: 1,
          title: "Le Dix Boutique Hotel",
          list: `
            <li>Raouche – Beirut, Lebanon. </li>
            <li>Scope: Project Manager</li>
            <li>Client: Cheikh Mohammad Al Shugary</li>
            <li>Consultant: Khatib & Alami</li>
            <li>Area: 4,000m2</li>
            <li>Start Date: 2009</li>
            <li>Project Duration: 36 months</li>`,
            images:[{
              src:ledix1,
            },
            {
              src:ledix2,
            }],
          description: `
            <p>Located along the Mediterranean shoreline, Le Dix Hotel is an exquisite boutique destination, masterfully designed by the renowned Interior Decorator Pierre-Yves Rochon. </p>
            <p>Rising 14 stories above ground with seven basement levels equipped with a car lift, the hotel stands on a narrow 250m² triangular plot—a defining characteristic that shaped its technical challenges.10 exclusive suites, arranged as simplex and duplex units, showcase diverse interior design schemes and layouts. At its crown, a rooftop restaurant offers guests an elevated dining experience with a panoramic sea view. </p>
            <P>Originally conceived as a furnished apartment building in its core and shell phase, its transformation into a high-end boutique hotel demanded meticulous adaptation to meet stringent industry norms and technical requirements, further emphasizing the complexity of the conversion. The compact footprint of the plot posed an added challenge, requiring the integration of essential hotel functions while maintaining an atmosphere of luxury and comfort. </p>
            <p>Tasked with overall project management, we guided the transformation of Le Dix Hotel into a hospitality landmark ensuring coordination among various actors and subcontractors of distinct work packages. </p>`
        },
        {
          id: 2,
          title: "Le Royal Hotel ",
          list: `
            <li>Erbil, Iraq</li>
            <li>Scope:  Design</li>
            <li>Client: Rawche Palm</li>
            <li>ID: Fouad Naayem / Architect</li>
            <li>Built Up Area: 120,000m²</li>
            <li>Start Date: 2013</li>
            <li>Project Duration: 36 months</li>`,
            images:[{
              src:leroyal1,
            },
            {
              src:leroyal2,
            }],
          description: `
            <p>Our scope encompassed the design and coordination of civil, mechanical, electrical, and external works for the 30 storey Le Royal Erbil Hotel, along with its exclusive residential compound annex and supporting infrastructure in coordination with the ID and operator.</p>
            <pTo ensure financial sustainability and strategic project execution, the implementation was planned in phases, beginning with the residential compound to generate funding for subsequent sections. This phased approach required meticulous planning to integrate feasibility with execution, functionality, and long-term sustainability.</p>
            <p>Beyond the design phase, our responsibilities extended to the preparation of detailed tender documents and technical specifications.</p>
            <p>Additionally, we were entrusted with the role of Consultant and Contract Administrator for the enabling works of the residential annex. In this capacity, we oversaw the project's early-stage development, ensuring that construction progressed with adherence to project requirements.</p>`
        },
        {
          id: 3,
          title: "Le Royal Hotel",
          list: `
            <li>Dbayeh, Lebanon. </li>
            <li>Scope: Consultant/Project Manager</li>
            <li>Client:Leisure Hills </li>
            <li>Built Up Area: 6,000m²</li>
            <li>Start Date: 2015</li>
            <li>Project Duration: 12 months</li>`,
            images:[{
              src:leroyaldb1,
            },
            {
              src:leroyaldb2,
            }],
          description: `
            <p>The Acacia Residences is located in the Sodeco sector of Ashrafieh, close to numerous retails, leisure spots and nightlife hubs.</p>
            <p>The building is a medium-rise structure consisting of five basements dedicated to car parks, cellars, and technical areas, along with 14 upper floors. Each floor accommodates three apartments of varying sizes, designed with a flexible layout of adjustable internal partitions that allows different combinations to suit various tastes and requirements.</p>
            <p>MEC role as Construction Manager encompassed the full lifecycle of the project. During the pre-construction phase, we collaborated with the design team, prepared tender documents for various work packages, assisted in the bid award process, and developed the baseline programme and cash flow projections. </p>
            <p>In the construction phase, we were responsible for overseeing work progress, ensuring quality control, managing cost and time, and acting as the client's representative on site.
Our involvement extended into the defects liability period, where we conducted inspections, coordinated repairs, and, on several occasions, responded to post-handover queries and resolved technical issues beyond contract closure.
</p>`
        },
        {
          id: 4,
          title: "Hilton Downtown Beirut Hotel",
          list: `
            <li>Beirut - Lebanon</li>
            <li>Scope: Consultant/Owner Representative</li>
            <li>Client: Sharikat Al Ikarat wal Abniah (SIWA)</li>
            <li>Built Up Area:  22,000m²</li>
            <li>Start Date: 2016</li>
            <li>Project Duration: 24 months</li>`,
            images:[{
              src:hilton1,
            },
            {
              src:hilton2,
            }],
          description: `
            <p>This five star hotel is located in the heart of Downtown Beirut near the Old Souks. </p>
            <p>It features 161 rooms and suites spread across eight floors, with five basement levels dedicated to a modular ballroom and conference and meeting rooms, technical facilities and parking. </p>
            <p>The ground floor welcomes guests with a refined restaurant enjoying an indoor and outdoor seating, a modern bar and cigar lounge supported by the back of house. A mezzanine floor houses the administrative offices while the rooftop offers a second indoor dining experience and outdoor around a swimming pool with breathtaking views overlooking the Mediterranean Sea and the mountains.</p>
            <p>Our role was to oversee and supervise the rehabilitation of the entire hotel, ensuring that all work met Hilton's high standards. We also acted as the key coordinator between the Owner, Interior Designer, Hilton, and subcontractors, including suppliers of furniture, fixtures, and equipment (FF&E). </p>
            <p>The hotel opened its doors in December 2018 offering guests a seamless blend of comfort, luxury, and impeccable service.</p>`
        }
      ]
    },



    {
      id: "tab-pane-3",
      link:"special-projects",
      title: "03. Special Projects",
      image: home3,
      heading: "25 Years Of Experience In Architecture Industry",
      description:
"Our Special Projects reflect MEC Consultant’s commitment to versatility and innovation. These one-of-a-kind endeavors often involve unconventional design requirements, historical preservation, or short-term installations that demand unique planning and execution. From restoring cultural landmarks to creating eco-friendly pavilions and immersive exhibition spaces, we take pride in our ability to adapt, invent, and deliver solutions that go beyond the typical scope of construction.",      features: ["Design Approach", "Innovative Solutions", "Project Management"],
      projects: [
        {
          id: 1,
          title: "Cesar Debbas et Fils HQ",
          list: `
            <li>Adlieh-Beirut Lebanon</li>
            <li>Scope: Contractor</li>
            <li>Client: Cesar Debbas & Fils</li>
            <li>Start Date: 2023</li>
            <li>Project Duration: 9 months</li>`,
            images:[{
              src:debbasHQ1,
            },
            {
              src:debbasHQ2,
            }],
          description: `
            <p>The project involved the meticulous relocation of César Debbas et Fils' headquarter, a process that required both technical precision and planning. This undertaking began with the careful dismantling and salvaging of key elements from the previous location, ensuring that valuable assets were preserved and integrated into the new space.</p>
            <p>Following this, fit-out, mechanical and finishing works were carried out on the core and shell of the new headquarter, transforming it into a fully functional environment. </p>
            `
        },
        {
          id: 2,
          title: "Lighting Avenue",
          list: `
            <li>Adlieh-Beirut Lebanon</li>
            <li>Scope: Contractor</li>
            <li>Client: Cesar Debbas & Fils</li>
            <li>ID: Sandra Ghantous</li>
            <li>Built Up Area: 18,000m²</li>
            <li>Start Date: 2022</li>
            <li>Project Duration: 12 months</li>`,
            images:[{
              src:light1,
            },
            {
              src:light2,
            }],
          description: `
            <p>The Lighting Avenue is the latest showroom of  César Debbas et Fils designed to showcase a stunning collection of lighting fixtures and a captivating destination designed to illuminate the world of lighting solutions. Spanning 350m² on the ground floor, the space offers an immersive experience in lighting display. Above, a 120m² mezzanine level serves as the administrative hub integrated into the showroom’s layout. </p>
            <p>Our role encompasses the execution and delivery of all interior design, civil, and MEP (mechanical, electrical, and plumbing) works ensuring a seamless and high-quality finish. </p>
            <p>With a commitment to precision and excellence, every detail of the space has been carefully crafted to reflect both functionality and aesthetic brilliance.</p>`
        },
        {
          id: 3,
          title: "Brazil Embassy – Consular Section",
          list: `
            <li>Downtown Beirut – Lebanon</li>
            <li>Scope: Construction Manager</li>
            <li>Client: Brazil Embassy</li>
            <li>Start Date: 2023</li>
            <li>Project Duration: 6months</li>`,
            images:[{
              src:brazil1,
            },
            {
              src:brazil2,
            }],
          description: `
            <p>The Brazil Consular section is located in a modern high-end building in Downtown Beirut. While it is integrated with the embassy on the same flat floor level, its operations are conducted separately to ensure an uninterrupted workflow for other departments and sections.</p>
            <p>Our scope included the execution of the fit out works and managing the construction of the electrical works of a core-and-shell space in coordination with the Client and Facility Management Company. </p>
            <p>The internal partitioning is modular and dismountable featuring bullet proof windows to ensure both flexibility and security for personnel. The floor infrastructure was connected to the building’s common electro-mechanical systems with access restricted, monitored and controlled at the basement and ground floor level. </p>
            <p>The final outcome adhered to the designated layout and applicable security protocols.</p>`
        },
        {
          id: 4,
          title: "Ain Ksour Villa – Mount Lebanon, Lebanon",
          list: `
            <li>Mount Lebanon, Lebanon</li>
            <li>Scope: Construction Manager</li>
            <li>Client: Mr Rabih Ali</li>
            <li>Start Date: 2020</li>
            <li>Project Duration: 12 months</li>`,
            images:[{
             src:ainksour1,
            },
            {
              src:ainksour2,
            }],
          description: `
  <p>
    Ain Ksour Villa is a traditional Lebanese home with two 200m² floors, originally connected only from the outside. MEC was tasked with its full rehabilitation, focusing on a modern interior redesign while preserving its historic facades and authentic character.
  </p>

  <p>
    The renovation included removing cement block partitions and two shear walls. Steel beams and columns were added to open up the layout, and a new internal staircase was built to link the floors and improve flow.
  </p>

  <p>
    All architectural elements were restored using quality materials. The stone facade was sandblasted, joints repaired, and treated with a transparent water-repellent. Original arcades were kept, and old metal doors and windows were replaced with insulated aluminum frames.
  </p>

  <p>
    Electrical and plumbing systems were fully upgraded. Solar panels with battery backup and a standby generator were added to ensure continuous power and sustainability.
  </p>`
        },
                {
          id: 5,
          title: "Saleh Barakat Art Gallery – Beirut, Lebanon",
          list: `
            <li>Clemenceau – Beirut - Lebanon</li>
            <li>Scope: Construction Manager</li>
            <li>Client: Saaleh Barakat</li>
            <li>ID: L.E.FT</li>
            <li>Built Up Area: 800m²</li>
            <li>Start Date: 2015</li>
            <li>Project Duration: 10 months</li>`,
            images:[{
              src:saleh1,
            },
            {
              src:saleh2,
            }],
          description: `
            <p>Nestled near Downtown Beirut, this gallery was once a vibrant theater, occupying both the ground and basement floors of an existing building. Numerous dispositioning, repartitioning, internal and external modifications and slab restructuring were necessary to carefully adapt the space to suit its new artistic purpose and transform it into a modern art space.</p>
            <p>Our scope involved managing the construction of these changes ensuring every architectural, structural, and mechanical detail was completed to the highest standards in compliance with the ID design. Given the tight timeline, our team worked in two shifts to bring this vision to life, delivering a fully renovated gallery guaranteeing quality and durability.
            </p>`
        }
      ]
    },
    {
      id: "tab-pane-4",
      link:"infrastructure",
      title: "04. Infrastructure",
      image: home4,
      heading: "25 Years Of Experience In Architecture Industry",
      description:
"At the core of every thriving city is a reliable and forward-thinking infrastructure system. MEC Consultant has extensive experience in developing infrastructure projects that support long-term urban and industrial growth. Our work spans from roadways and transit systems to smart city frameworks and industrial zones. We focus on sustainable, scalable solutions that enhance connectivity, safety, and quality of life for communities and businesses alike.",      features: ["Design Approach", "Innovative Solutions", "Project Management"],
      projects: [
        {
          id: 1,
          title: "Outside Plant (OSP) Phase 2 Telecommunication Project: ",
          list: `
            <li>Scope: Technical Assistant & Quality Control</li>
            <li>Client: CET</li>
            <li>Consultant: Khatib & Alami</li>
            <li>Start Date: 2001</li>
            <li>Project Duration: 48 months</li>`,
            images:[{
              src:osp1,
              // alt:"al-hosn-1"
            },
            {
              src:osp2,
              // alt:"al-hosn-2"
            }],
          description: `
            <p>Our scope encompassed the comprehensive preparation of bidding documents and pricing for the Telecommunication Network Project (MOT Copper Network Expansion) for two tenderers covering the regions of Mount and South Lebanon. This phase required extensive negotiation with suppliers and specialized subcontractors in order to optimize pricing and construction time and ensure a competitive and well-structured bid submission.</p>
            <p>Following the bid award, our responsibilities shifted towards project execution, with a strong focus on procurement, the development of shop drawings, and material submittals. Additionally, we played a crucial role in overall Contractor Quality Control (CQC), ensuring that all materials, workmanship, and construction processes adhered to the contractual requirements and approved submittals.</p>`
        },
        {
          id: 2,
          title: "Future Oriented Telecommunication Access Project",
          list: `
            <li>Mount & South Lebanon</li>
            <li>Scope: Project Director</li>
            <li>Client: OGERO</li>
            <li>Consultant: Khatib & Alami</li>
            <li>Start Date: 2018</li>
            <li>Project Duration: 36 months</li>`,
            images:[{
          src:fttx1
            },
            {
              src:fttx2
              // alt:"al-hosn-2"
            }],
          description: `
            <p>We were tasked to replace the existing public switched telephone network (PSTN) situated in part of Mount & South Lebanon by the Fiber Optic infrastructure FTTX. This transformation involved migrating the customer base to the new platform by the construction & installation of key fiber optic components including the Fiber to the X (FTTX), the Optical Distribution network (ODN), the Optical Line Network (OLT), the active cabinets and the Customer Premise Equipment (CPE).</p>
            <p>Execution was conducted in a difficult landscape of different actors with overlapping responsibilities in monitoring and approvals. Additionally, coordination with municipalities and utility agencies presented further challenges, requiring meticulous planning and collaboration. Unforeseen disruptions due to the financial collapse and the COVID-19 pandemic put significant strains on operations creating constraints on procurement and logistics.</p>
            <p>Despite these difficulties and through adaptive execution and mitigating delay planning the project progressed efficiently and deployment of fiber optic was successful in different places.</p>`
        },
        {
          id: 3,
          title: "Z – PORTAL VEHICLE SCANNER ",
          list: `
            <li> Yarze – Lebanon</li>
            <li>Scope: Contrator</li>
            <li>Client: Al Hamra Group</li>
            <li>Supplier: AS&E</li>
            <li>Start Date: 2014</li>
            <li>Project Duration: 6 months</li>`,
            images:[{
              src:zportal,
            },
            {
              src:zportal1,
              // alt:"al-hosn-2"
            }],
          description: `
            <p>We were entrusted with the execution and handover of the civil and backbone infrastructure works for the installation of a state-of-the-art vehicle scanner at the main entrance of the Lebanese Ministry of Defense.</p>
            <p>This project required precision and strict adherence to security protocols, as it played a crucial role in enhancing the ministry’s security measures. </p>
            <p>Every phase was carried out with meticulous planning and execution, ensuring non interrupted traffic flow to the ministry while maintaining the highest standards of quality and security.
            </p>
            <p>Through our commitment to excellence, we successfully delivered a critical security infrastructure upgrade.</p>`
        }
      ]
    },
  ];

  export default projectData
