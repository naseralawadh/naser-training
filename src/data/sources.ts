const CSC_PAGES =
  "https://portal.csc.gov.kw/webcenter/portal/oracle/webcenter/page/scopedMD/s66f0b62a_f66c_4164_bd71_3b4d3535de3c";
const ENCYCLOPEDIA =
  "https://scpd.gov.kw/archive/%D8%A7%D9%84%D9%85%D9%88%D8%B3%D9%88%D8%B9%D8%A9%20%D8%A7%D9%84%D9%82%D8%A7%D9%86%D9%88%D9%86%D9%8A%D8%A9%20%D9%88%D8%A7%D9%84%D9%82%D8%B6%D8%A7%D9%8A%D9%94%D9%8A%D8%A9%20%D9%84%D9%84%D9%88%D8%B8%D8%A7%D9%8A%D9%94%D9%81%20%D8%A7%D9%84%D8%A7%D9%95%D8%B4%D8%B1%D8%A7%D9%81%D9%8A%D8%A9%20%D8%A7%D9%84%D8%AC%D8%B2%D8%A1%20%D8%A7%D9%84%D8%A7%D9%88%D9%84.pdf";

/** Kuwaiti government sites only. */
export const sources = {
  legislationSearch: `${CSC_PAGES}/Paged9309e81_857e_4bfa_b735_8b8919c7420d.jspx`,
  lawAndRegulation: `${CSC_PAGES}/Page72991c0f_f205_47ec_a21a_1858493d4f89.jspx`,
  encyclopedia: ENCYCLOPEDIA,
};

export const articleSource = (page: number) => `${ENCYCLOPEDIA}#page=${page}`;
