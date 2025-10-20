import React from "react";

import { Typography } from "antd";

const { Title, Text } = Typography;

const EmergencyContactsContent = () => (
  <div style={{ lineHeight: 1.8 }}>
    <Text style={{ display: "block", marginBottom: 16 }}>
      A comprehensive list of emergency and essential contact numbers for quick
      access to critical services.
    </Text>

    <Title level={5}>
      Key Emergency and Public Service Contact Numbers in Bangalore
    </Title>

    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 12,
        marginTop: 16,
      }}
    >
      <div>
        <Text strong>Police Emergency: </Text>
        <Text>
          100 - Immediate assistance in cases of crime, accidents, or public
          safety emergencies.
        </Text>
      </div>

      <div>
        <Text strong>Fire Services: </Text>
        <Text>
          101 - For fire-related emergencies requiring rescue or fire
          suppression.
        </Text>
      </div>

      <div>
        <Text strong>Medical Emergency: </Text>
        <Text>102 / 108 - For ambulance services and urgent medical aid.</Text>
      </div>

      <div>
        <Text strong>Bangalore Traffic Police: </Text>
        <Text>
          080-2294-2130 / 112 - For traffic-related issues and road accidents.
        </Text>
      </div>

      <div>
        <Text strong>BESCOM: </Text>
        <Text>1912 - For power outages and electrical faults.</Text>
      </div>

      <div>
        <Text strong>BBMP Helpline: </Text>
        <Text>
          1800-425-4343 - For civic complaints including roads, drainage, and
          parks.
        </Text>
      </div>

      <div>
        <Text strong>Disaster Management: </Text>
        <Text>1077 - For natural disasters and calamities.</Text>
      </div>

      <div>
        <Text strong>Women's Helpline: </Text>
        <Text>1091 - Support for women in distress or facing violence.</Text>
      </div>

      <div>
        <Text strong>Child Helpline: </Text>
        <Text>
          1098 - For concerns related to child welfare or emergencies.
        </Text>
      </div>

      <div>
        <Text strong>Senior Citizens Helpline: </Text>
        <Text>14567 - Support services for elderly citizens.</Text>
      </div>
    </div>

    <Title level={5} style={{ marginTop: 24 }}>
      Important Links
    </Title>
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 8,
        marginTop: 16,
      }}
    >
      <div>
        <Text strong>BBMP Official Website: </Text>
        <a
          href="https://bbmp.karnataka.gov.in"
          target="_blank"
          rel="noopener noreferrer"
        >
          https://bbmp.karnataka.gov.in
        </a>
      </div>

      <div>
        <Text strong>Seva Sindhu Portal: </Text>
        <a
          href="https://sevasindhu.karnataka.gov.in"
          target="_blank"
          rel="noopener noreferrer"
        >
          https://sevasindhu.karnataka.gov.in
        </a>
      </div>

      <div>
        <Text strong>Bangalore One: </Text>
        <a
          href="https://koneapp.cmsuat.co.in/Public/"
          target="_blank"
          rel="noopener noreferrer"
        >
          https://koneapp.cmsuat.co.in/Public/
        </a>
      </div>

      <div>
        <Text strong>BESCOM: </Text>
        <a href="https://bescom.org" target="_blank" rel="noopener noreferrer">
          https://bescom.org
        </a>
      </div>

      <div>
        <Text strong>BWSSB: </Text>
        <a
          href="https://bwssb.karnataka.gov.in"
          target="_blank"
          rel="noopener noreferrer"
        >
          https://bwssb.karnataka.gov.in
        </a>
      </div>

      <div>
        <Text strong>Helpline Numbers: </Text>
        <a
          href="https://karnataka.gov.in/new-page/Helpline%20Numbers/en"
          target="_blank"
          rel="noopener noreferrer"
        >
          https://karnataka.gov.in/new-page/Helpline%20Numbers/en
        </a>
      </div>
    </div>
  </div>
);

export default EmergencyContactsContent;
