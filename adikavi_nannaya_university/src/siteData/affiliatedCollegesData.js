// const collegeTypes = [
//     {
//       name: 'Undergraduate (UG) Colleges',
//       districts: [
//         { name: 'East Godavari District', pdf: 'https://www.aknu.edu.in/CDC/links/cdc/AFC%202021/EAST%20GODAVARI%20CONTACT%20DETAILS.pdf' },
//         { name: 'Kakinada District', pdf: 'https://www.aknu.edu.in/CDC/links/cdc/AFC%202021/KAKINADA%20DISTRICT%20CONTACT%20DETAILS.pdf' },
//         { name: 'Dr.B R Ambedkar Konaseema District', pdf: 'https://www.aknu.edu.in/CDC/links/cdc/AFC%202021/DR%20B%20R%20AMBEDKAR%20KONASEEMA%20DISTRICT%20CONTACT%20DETAILS.pdf' },
//         { name: 'Alluri Sitharamaraju District', pdf: 'https://www.aknu.edu.in/CDC/links/cdc/AFC%202021/ALLURI%20SITHARAMARAJU%20DISTRICT%20CONTACT%20DETAILS.pdf' },
//         { name: 'West Godavari District', pdf: 'https://www.aknu.edu.in/CDC/links/cdc/AFC%202021/WEST%20GODAVARI%20DISTRICT%20CONTACT%20DETAILS.pdf' },
//         { name: 'Eluru District', pdf: 'https://www.aknu.edu.in/CDC/links/cdc/AFC%202021/ELURU%20DISTRICT%20CONTACT%20DETAILS.pdf' },
//       ],
//     },
//     {
//       name: 'Post Graduate (PG) Colleges',
//       districts: [
//         { name: 'East Godavari District', pdf: 'https://www.aknu.edu.in/CDC/links/cdc/AFC%202021/PG%20EAST%20GODAVARI%20DISTRICT.pdf' },
//         { name: 'Kakinada District', pdf: 'https://www.aknu.edu.in/CDC/links/cdc/AFC%202021/PG%20KAKINADA%20DISTRICT%20CONTACT%20DETAILS.pdf' },
//         { name: 'Dr.B R Ambedkar Konaseema District', pdf: '/pdfs/pg-konaseema.pdf' },
//         { name: 'West Godavari District', pdf: 'https://www.aknu.edu.in/CDC/links/cdc/AFC%202021/PG%20DR%20BR%20AMBEDKAR%20KONASEEMA%20DISTRICT%20CONTACT%20DETAILS.pdf' },
//         { name: 'Eluru District', pdf: 'https://www.aknu.edu.in/CDC/links/cdc/AFC%202021/PG%20ELURU%20DISTRICT%20CONTACT%20DETAILS.pdf' },
//       ],
//     },
//     {
//       name: 'Education Colleges',
//       districts: [
//         { name: 'East Godavari District', pdf: '' },
//         { name: 'Kakinada District', pdf: 'https://www.aknu.edu.in/CDC/links/cdc/AFC%202021/EDUCATION%20CONTACT%20DETAILS%20KAKINADA%20DISTRICT.pdf' },
//         { name: 'Dr.B R Ambedkar Konaseema District', pdf: 'https://www.aknu.edu.in/CDC/links/cdc/AFC%202021/EDUCATION%20CONTACT%20DETAILS%20DR%20B%20R%20AMBEDKAR%20KONASEEMA%20DISTRICT.pdf' },
//         { name: 'Alluri Sitharamaraju District', pdf: 'https://www.aknu.edu.in/CDC/links/cdc/AFC%202021/EDUCATION%20CONTACT%20DETAILS%20ASR%20DISTRICT.pdf' },
//         { name: 'West Godavari District', pdf: 'https://www.aknu.edu.in/CDC/links/cdc/AFC%202021/EDUCATION%20CONTACT%20DETAILS%20WEST%20GODAVARI%20DISTRICT.pdf' },
//         { name: 'Eluru District', pdf: 'https://www.aknu.edu.in/CDC/links/cdc/AFC%202021/EDUCATION%20CONTACT%20DETAILS%20ELERU%20DISTRICT.pdf' },
//       ],
//     },
//     {
//       name: 'MBA Colleges',
//       districts: [
//         { name: 'East Godavari District', pdf: 'https://www.aknu.edu.in/CDC/links/cdc/AFC%202021/MBA%20CONTACT%20DETAILS%20EAST%20GODAVARI%20DISTRICT.pdf' },
//         { name: 'Kakinada District', pdf: 'https://www.aknu.edu.in/CDC/links/cdc/AFC%202021/MBA%20KAKINADA%20CONTACT%20DETAILS%20KAKINADA%20DISTRICT.pdf' },
//         { name: 'Dr.B R Ambedkar Konaseema District', pdf: 'https://www.aknu.edu.in/CDC/links/cdc/AFC%202021/MBA%20CONTACT%20DETAILS%20DR%20B%20R%20AMBEDKAR%20KONASEEMA%20DISTRICT.pdf' },
//         { name: 'West Godavari District', pdf: 'https://www.aknu.edu.in/CDC/links/cdc/AFC%202021/MBA%20CONTACT%20DETAILS%20WEST%20GODAVARI%20DISTRICT.pdf' },
//         { name: 'Eluru District', pdf: 'https://www.aknu.edu.in/CDC/links/cdc/AFC%202021/MBA%20CONTACT%20DETAILS%20ELURU%20DISTRICT.pdf' },
//       ],
//     },
//     {
//       name: 'MCA Colleges',
//       districts: [
//         { name: 'East Godavari District', pdf: 'https://www.aknu.edu.in/CDC/links/cdc/AFC%202021/MCA%20CONTRACT%20DETAILS%20EAST%20GODAVARI%20DISTRICT.pdf' },
//         { name: 'Kakinada District', pdf: 'https://www.aknu.edu.in/CDC/links/cdc/AFC%202021/MCA%20CONTRACT%20DETAILS%20KAKINADA%20DISTRICT.pdf' },
//         { name: 'Dr.B R Ambedkar Konaseema District', pdf: 'https://www.aknu.edu.in/CDC/links/cdc/AFC%202021/MCA%20CONTACT%20DETAILS%20DR%20B%20R%20AMBEDKAR%20KONASEEMA%20DISTRICT.pdf' },
//         { name: 'West Godavari District', pdf: 'https://www.aknu.edu.in/CDC/links/cdc/AFC%202021/MCA%20CONTACT%20DETAILS%20WEST%20GODAVARI%20DISTRICT.pdf' },
//         { name: 'Eluru District', pdf: 'https://www.aknu.edu.in/CDC/links/cdc/AFC%202021/MCA%20CONTACT%20DETAILS%20ELURU%20DISTRICT.pdf' },
//       ],
//     },
//     {
//       name: 'LAW Colleges',
//       districts: [
//         { name: 'East Godavari District', pdf: 'https://www.aknu.edu.in/CDC/links/cdc/AFC%202021/LAW%20CONTACT%20DETAILS%20EAST%20GODAVARI%20DISTRICT.pdf' },
//         { name: 'Kakinada District', pdf: 'https://www.aknu.edu.in/CDC/links/cdc/AFC%202021/LAW%20CONTRACT%20DETAILS%20KAKINADA%20DISTRICT.pdf' },
//         { name: 'West Godavari District', pdf: 'https://www.aknu.edu.in/CDC/links/cdc/AFC%202021/LAW%20CONTACT%20DETAILS%20WEST%20GODAVARI%20DISTRICT.pdf' },
//       ],
//     },
//   ];

//   export default collegeTypes;

// utils/collegeTypes.js

import {
  mbaColleges,
  Post_Graduate,
  MCA,
  LAW,
  Education,
  Undergraduate,
} from "@/utils/url";

// Base mapping of category names to URLs
const collegeTypesBase = [
  { name: "Undergraduate (UG) Colleges", url: Undergraduate },
  { name: "Post Graduate (PG) Colleges", url: Post_Graduate },
  { name: "Education Colleges", url: Education },
  { name: "MBA Colleges", url: mbaColleges },
  { name: "MCA Colleges", url: MCA },
  { name: "LAW Colleges", url: LAW },
];

export async function getCollegeTypes() {
  const enrichedTypes = await Promise.all(
    collegeTypesBase.map(async (college) => {
      try {
        const listUrl = `${college.url}/List_of_Colleges`;
        const detailsUrl = `${college.url}/Details`;

        const [listRes, detailsRes] = await Promise.all([
          fetch(listUrl),
          fetch(detailsUrl),
        ]);

        const listData = await listRes.json();
        const detailsData = await detailsRes.json();

        console.log
        return {
          name: college.name,
          listOfColleges: listData,
          details: detailsData,
        };
      } catch (err) {
        console.error(`❌ Failed to fetch ${college.name}`, err);
        return { name: college.name, listOfColleges: [], details: [] };
      }
    })
  );

  return enrichedTypes;
}
