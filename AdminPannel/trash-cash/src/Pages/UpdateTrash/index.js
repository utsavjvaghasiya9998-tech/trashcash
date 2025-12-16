import React, { useState, useEffect } from "react";
import { Typography, Form, Input, Button, Upload, message, Card } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

function UpdateTrash() {
  const { id } = useParams();
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const [image, setImage] = useState(null);
  const [previewImage, setPreviewImage] = useState("");

  // Fetch trash item
  useEffect(() => {
    const loadTrash = async () => {
      try {
        const res = await axios.get(`http://localhost:4000/api/trashitem/${id}`);
        const item = res.data;

        form.setFieldsValue({
          name: item.name,
          price: item.price,
        });

        if (item.image) {
          setPreviewImage(item.image);
          setImage(item.image);
        }
      } catch {
        message.error("Failed to load trash details.");
      }
    };

    loadTrash();
  }, [id, form]);

  const handleImageUpload = (file) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);

    reader.onload = () => {
      setPreviewImage(reader.result);
      setImage(reader.result);
    };

    return false;
  };

  const onFinish = async (values) => {
    try {
      await axios.put(
        `http://localhost:4000/api/trashitem/update/${id}`,
        { ...values, image }
      );

      message.success("Trash updated successfully!");
      navigate(-1);
    } catch {
      message.error("Failed to update.");
    }
  };

  return (
    <div
      style={{
        marginLeft: "340px",
        paddingTop: "10px",
        paddingBottom: "10px",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        // background: "#f5f6fa",
         width: "100%",
      }}
    >
      <Card
        style={{
          width: "100%",
          maxWidth: "600px",
          padding: "25px",
          borderRadius: "14px",
          boxShadow: "0px 8px 24px rgba(0,0,0,0.12)",
          background: "#fff",
        }}
      >
        <Typography.Title
          level={3}
          style={{
            textAlign: "center",
            fontWeight: 700,
            color: "#0d1b2a",
            marginBottom: 20,
          }}
        >
          Update Trash Item
        </Typography.Title>

        <Form layout="vertical" form={form} onFinish={onFinish}>
          <Form.Item
            label={<b>Name</b>}
            name="name"
            rules={[{ required: true, message: "Enter item name" }]}
          >
            <Input size="large" placeholder="Enter trash name" />
          </Form.Item>

          <Form.Item
            label={<b>Price</b>}
            name="price"
            rules={[{ required: true, message: "Enter price" }]}
          >
            <Input size="large" type="number" placeholder="Enter price per kg" />
          </Form.Item>

          <Form.Item label={<b>Upload Image</b>}>
            <Upload
              beforeUpload={handleImageUpload}
              showUploadList={false}
              accept="image/*"
            >
              <Button icon={<UploadOutlined />}>Upload Image</Button>
            </Upload>
          </Form.Item>

          {previewImage && (
            <div style={{ textAlign: "center", marginBottom: 12 }}>
              <img
                src={previewImage}
                alt="Preview"
                style={{
                  width: 140,
                  height: 140,
                  objectFit: "cover",
                  borderRadius: 10,
                  border: "1px solid #dcdcdc",
                }}
              />
            </div>
          )}

          <Button
            type="primary"
            htmlType="submit"
            size="large"
            block
            style={{ marginTop: 10 }}
          >
            Update Item
          </Button>

          <Button type="link" block onClick={() => navigate(-1)}>
            ← Go Back
          </Button>
        </Form>
      </Card>
    </div>
  );
}

export default UpdateTrash;
