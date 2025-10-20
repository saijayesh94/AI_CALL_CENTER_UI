import React from "react";
import { Form, Input, Button, Card } from "antd";

const CreateChatForm = ({ handleCancel }) => {
  const onFinish = (values) => {
    console.log("Chat Name:", values.chatName);
    handleCancel();
  };

  const onFinishFailed = (errorInfo) => {
    console.log("Failed:", errorInfo);
    handleCancel();
  };

  return (
    <Form
      // name="basic"
      layout="horizontal"
      // labelCol={{ span: 8 }}
      // wrapperCol={{ span: 16 }}
      onFinish={onFinish}
      onFinishFailed={onFinishFailed}
      autoComplete="off"
    >
      <Form.Item
        label="Chat Name"
        name="chatName"
        rules={[{ required: true, message: "Please enter a chat name" }]}
      >
        <Input placeholder="Enter chat name" />
      </Form.Item>

      <Form.Item>
        <Button type="primary" htmlType="submit" style={{}}>
          Submit
        </Button>
      </Form.Item>
    </Form>
  );
};

export default CreateChatForm;
