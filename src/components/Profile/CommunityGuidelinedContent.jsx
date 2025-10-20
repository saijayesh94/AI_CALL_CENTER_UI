import React from "react";
import { Typography } from "antd";

const { Title, Text } = Typography;

const CommunityGuidelinesContent = () => (
  <div style={{ lineHeight: 1.8 }}>
    <Text style={{ display: "block", marginBottom: 16 }}>
      The community guidelines in Bangalore are designed to promote responsible
      and humane coexistence between residents and animals, maintain public
      safety, and ensure civic harmony.
    </Text>

    <Title level={5}>Key Aspects of Bangalore Community Guidelines</Title>

    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 16,
        marginTop: 16,
      }}
    >
      <div>
        <Title level={5} style={{ marginBottom: 8 }}>
          Animal Welfare and Management
        </Title>
        <Text>
          The guidelines encourage responsible pet ownership, proper management
          of community animals, and create designated feeding zones to prevent
          conflicts with residents.
        </Text>
      </div>

      <div>
        <Title level={5} style={{ marginBottom: 8 }}>
          Feeding and Care of Community Animals
        </Title>
        <Text>
          Feeding of street animals should be conducted at designated spots,
          avoiding private properties without permission, and ensuring animals
          receive proper nutrition without causing nuisance or health hazards.
        </Text>
      </div>

      <div>
        <Title level={5} style={{ marginBottom: 8 }}>
          Community Participation
        </Title>
        <Text>
          Resident associations and institutions are urged to collaborate with
          local authorities on animal welfare initiatives, address harassment or
          cruelty cases, and participate in awareness campaigns.
        </Text>
      </div>

      <div>
        <Title level={5} style={{ marginBottom: 8 }}>
          Law Compliance
        </Title>
        <Text>
          Residents must adhere to the Prevention of Cruelty to Animals Act,
          1960, Animal Birth Control Rules, 2023, and other relevant laws, with
          strict penalties for violations.
        </Text>
      </div>

      <div>
        <Title level={5} style={{ marginBottom: 8 }}>
          Deadlines and Enforcement
        </Title>
        <Text>
          The guidelines issued in July 2024 mandated implementing these norms
          by January 15, 2025, with ongoing monitoring through surprise
          inspections by authorities.
        </Text>
      </div>

      <div>
        <Title level={5} style={{ marginBottom: 8 }}>
          Anti-Harassment & Misuse Prevention
        </Title>
        <Text>
          Authorities are cracking down on harassment of animal feeders, illegal
          removal of community animals, and misuse of dog bite reports,
          emphasizing enforcement of humane treatment.
        </Text>
      </div>
    </div>

    <Title level={5} style={{ marginTop: 24 }}>
      Broader Urban and Environmental Context
    </Title>
    <Text style={{ display: "block", marginTop: 12 }}>
      These community guidelines are part of Bangalore's larger effort to foster
      sustainable urban living and biodiversity conservation. They promote
      community engagement, responsible management of street animals, and legal
      compliance, ensuring a balanced approach to urban wildlife and human
      habitation. Compliance and active participation by community members are
      crucial for creating a harmonious and compassionate city environment.
    </Text>
  </div>
);

export default CommunityGuidelinesContent;
