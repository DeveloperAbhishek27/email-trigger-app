import React, { useState } from "react";
import InputField from "./ui/input";
import { submitForm } from "../api/formApi";

const Email_trigger = () => {
  const inputFields = [
    {
      type: "text",
      name: "name",
      placeholder: "Enter Name",
    },

    {
      type: "text",
      name: "company",
      placeholder: "Enter Company",
    },

    {
      type: "number",
      name: "age",
      placeholder: "Enter Age",
    },

    {
      type: "email",
      name: "email",
      placeholder: "Enter Email",
    },

    {
      type: "text",
      name: "contactNumber",
      placeholder: "Enter Contact Number",
    },
  ];

  const [formData, setFormData] = useState({
    name: "",
    company: "",
    age: "",
    email: "",
    contactNumber: "",
    gender: "",
    query: "",
    disposition: "",
  });

  // HANDLE CHANGE
  const handleChange = (e) => {
    setFormData({
      ...formData,

      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // VALIDATION
    if (
      !formData.name.trim() ||
      !formData.company.trim() ||
      !formData.gender.trim() ||
      !formData.age ||
      !formData.email.trim() ||
      !formData.contactNumber.trim() ||
      !formData.query.trim() ||
      !formData.disposition.trim()
    ) {
      alert("Please Fill All Fields");
      return;
    }

    try {
      const data = await submitForm(formData);

      console.log("SUCCESS:", data);

      alert("Form Submitted Successfully");

      setFormData({
        name: "",
        company: "",
        gender: "",
        age: "",
        email: "",
        contactNumber: "",
        query: "",
        disposition: "",
      });
    } catch (error) {
      console.log("ERROR:", error);

      alert("Something Went Wrong");
    }
  };

  return (
    <section className="min-h-screen flex justify-center items-center py-20 bg-gray-200 px-4">
      <div className="w-full max-w-xl bg-white rounded-3xl shadow-lg p-8">
        <form onSubmit={handleSubmit} className="space-y-4">
          {inputFields.map((field, index) => (
            <InputField
              key={index}
              type={field.type}
              name={field.name}
              placeholder={field.placeholder}
              value={formData[field.name]}
              onChange={handleChange}
            />
          ))}

          <InputField
            type="select"
            name="gender"
            placeholder="Select Gender"
            value={formData.gender}
            onChange={handleChange}
            options={["Male", "Female", "Other"]}
          />

          <InputField
            type="textarea"
            name="query"
            placeholder="Enter Query"
            value={formData.query}
            onChange={handleChange}
          />

          <InputField
            type="select"
            name="disposition"
            placeholder="Select Disposition"
            value={formData.disposition}
            onChange={handleChange}
            options={[
              "Customer Support",
              "Consultant Support",
              "B2B Lead",
              "New Lead",
              "General Enquiry",
            ]}
          />

          <button
            type="submit"
            className="w-full cursor-pointer bg-black text-white py-3 rounded-2xl mt-3 hover:scale-105 transition duration-300"
          >
            Submit Form
          </button>
        </form>
      </div>
    </section>
  );
};

export default Email_trigger;
