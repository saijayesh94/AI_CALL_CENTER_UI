import React from "react";
import { Typography } from "antd";

const { Title, Text } = Typography;

const SevaSindhuContent = () => (
  <div style={{ lineHeight: 1.8 }}>
    <Title level={4}>Seva Sindhu and Why?</Title>
    <Text>
      Seva Sindhu is a common citizen service portal to simplify access to
      government services across Karnataka, including BBMP (Bruhat Bengaluru
      Mahanagara Palike) services. Its primary goal is to save time and money by
      enabling citizens to avail themselves of services online or through
      designated service centers at district and local levels. It fosters
      transparency, accountability, and ease in service delivery while
      eliminating cumbersome, time-consuming procedures. This improves
      citizen-government interaction and enhances administrative efficiency.
    </Text>

    <Title level={5} style={{ marginTop: 24 }}>
      Services Provided by Seva Sindhu
    </Title>
    <Text>
      Seva Sindhu offers a broad suite of services covering diverse government
      departments and functions. Key services include:
    </Text>
    <ul style={{ marginTop: 12 }}>
      <li>
        <strong>Certificates:</strong> Issuance and creation of essential
        citizen certificates such as income, domicile, caste, birth, and death
        certificates.
      </li>
      <li>
        <strong>Licenses:</strong> Application and renewal of various licenses,
        including arms licenses.
      </li>
      <li>
        <strong>Public Distribution System (PDS):</strong> Services related to
        ration cards and provisions.
      </li>
      <li>
        <strong>Social Welfare Schemes:</strong> Disbursement of pensions
        including old-age, family, and widow pensions.
      </li>
      <li>
        <strong>Complaints:</strong> Registration and tracking of complaints
        related to unfair prices, absentee teachers, non-availability of
        doctors, and other civic issues.
      </li>
      <li>
        <strong>Right to Information (RTI):</strong> Online filing and tracking
        of RTI requests.
      </li>
      <li>
        <strong>Linking with e-Government Projects:</strong> Access to services
        like land records, driving license, vehicle registration, and tax
        payments.
      </li>
      <li>
        <strong>Information Dissemination:</strong> Updates on government
        schemes, entitlements, and important citizen information.
      </li>
      <li>
        <strong>Tax Assessment:</strong> Property tax and other government tax
        assessments and payments.
      </li>
    </ul>
    <Text style={{ display: "block", marginTop: 12 }}>
      These services are accessible online or through citizen service centers
      like Bangalore One and Karnataka One centers. The portal also provides
      information on employment opportunities and local events, making it a
      comprehensive platform for citizen engagement with the government.
    </Text>
    <Text style={{ display: "block", marginTop: 12 }}>
      Seva Sindhu is a significant step toward modernizing government-citizen
      interactions in Bengaluru and across Karnataka, ensuring service
      accessibility with reduced turnaround times and greater accountability.
    </Text>
  </div>
);

export default SevaSindhuContent;
