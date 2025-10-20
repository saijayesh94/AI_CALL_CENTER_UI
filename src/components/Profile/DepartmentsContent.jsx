import React from "react";
import { Typography } from "antd";

const { Title, Text } = Typography;

const DepartmentsContent = () => (
  <div style={{ lineHeight: 1.8 }}>
    <Text style={{ display: "block", marginBottom: 16 }}>
      Departments under Seva Sindhu, highlighting roles and responsibilities in
      providing public services:
    </Text>

    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div>
        <Title level={5} style={{ marginBottom: 8 }}>
          Department of Revenue
        </Title>
        <Text>
          Handles the assessment, demand, and collection of property taxes and
          other local taxes. Responsible for issuance of vital certificates such
          as income, domicile, caste, birth, and death certificates.
        </Text>
      </div>

      <div>
        <Title level={5} style={{ marginBottom: 8 }}>
          Department of Commercial Taxation
        </Title>
        <Text>
          Manages the licensing, registration, and collection of commercial
          taxes. Oversees compliance and regulates business activities.
        </Text>
      </div>

      <div>
        <Title level={5} style={{ marginBottom: 8 }}>
          Department of Drug Control
        </Title>
        <Text>
          Responsible for licensing, monitoring, and regulation of
          pharmaceutical manufacturing, sales, and quality assurance to ensure
          public safety.
        </Text>
      </div>

      <div>
        <Title level={5} style={{ marginBottom: 8 }}>
          Department of Food and Civil Supplies
        </Title>
        <Text>
          Oversees the Public Distribution System (PDS), including issuing
          ration cards and ensuring fair distribution of essential commodities.
        </Text>
      </div>

      <div>
        <Title level={5} style={{ marginBottom: 8 }}>
          Department of Planning
        </Title>
        <Text>
          Develops urban and rural development strategies, oversees
          infrastructure projects, and ensures sustainable growth of the city
          and districts.
        </Text>
      </div>

      <div>
        <Title level={5} style={{ marginBottom: 8 }}>
          Department of Transportation
        </Title>
        <Text>
          Manages registration of vehicles, issuance and renewal of driving
          licenses, transportation permits, and traffic management.
        </Text>
      </div>

      <div>
        <Title level={5} style={{ marginBottom: 8 }}>
          Department of Ayush
        </Title>
        <Text>
          Promotes traditional Indian medical systems like Ayurveda, Yoga,
          Unani, Siddha, and Homeopathy.
        </Text>
      </div>

      <div>
        <Title level={5} style={{ marginBottom: 8 }}>
          Department of Youth Empowerment and Sports
        </Title>
        <Text>
          Implements programs to foster youth development, organize sports
          events, and promote physical activities.
        </Text>
      </div>

      <div>
        <Title level={5} style={{ marginBottom: 8 }}>
          Department of Information and Public Relations
        </Title>
        <Text>
          Responsible for disseminating government information and managing
          public relations campaigns.
        </Text>
      </div>

      <div>
        <Title level={5} style={{ marginBottom: 8 }}>
          Department of Kannada and Culture
        </Title>
        <Text>
          Works to preserve and promote Kannada language, literature, arts, and
          cultural heritage.
        </Text>
      </div>

      <div>
        <Title level={5} style={{ marginBottom: 8 }}>
          Department of Empowerment and Senior Citizens Welfare
        </Title>
        <Text>
          Administers welfare schemes, pensions, and support programs for the
          elderly and differently-abled persons.
        </Text>
      </div>

      <div>
        <Title level={5} style={{ marginBottom: 8 }}>
          Bangalore Development Authority (BDA)
        </Title>
        <Text>
          Focuses on city planning, urban development, infrastructure projects,
          and land management.
        </Text>
      </div>

      <div>
        <Title level={5} style={{ marginBottom: 8 }}>
          Department of Women and Welfare
        </Title>
        <Text>
          Implements schemes for women's empowerment, child welfare, and
          community development programs.
        </Text>
      </div>

      <div>
        <Title level={5} style={{ marginBottom: 8 }}>
          Department of Personnel and Administrative Reforms
        </Title>
        <Text>
          Facilitates administrative reforms, personnel management, and policy
          implementation.
        </Text>
      </div>

      <div>
        <Title level={5} style={{ marginBottom: 8 }}>
          Department of Labor
        </Title>
        <Text>
          Oversees labor rights, employment schemes, skill development
          initiatives, and welfare programs for workers.
        </Text>
      </div>
    </div>
  </div>
);
export default DepartmentsContent;
