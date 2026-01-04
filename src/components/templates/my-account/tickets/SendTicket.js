"use client";
import { PaperAirplaneIcon } from "@heroicons/react/20/solid";
import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";

function SendTicket() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [departments, setDepartments] = useState([]);
  const [subDepartments, setSubDepartments] = useState([]);
  const [priority, setPriority] = useState(1);
  const [departmentID, setDepartmentID] = useState(-1);
  const [subDepartmentID, setSubDepartmentID] = useState(-1);

  useEffect(() => {
    const getDepartments = async () => {
      const res = await fetch("/api/departments");
      const data = await res.json();
      setDepartments([...data]);
    };

    getDepartments();
  }, []);

  useEffect(() => {
    const getSubDepartments = async () => {
      const res = await fetch(`/api/departments/sub/${departmentID}`);

      if (res.status === 200) {
        const data = await res.json();
        setSubDepartments([...data]);
      }
    };

    getSubDepartments();
  }, [departmentID]);

  const sendTicket = async () => {
    // Validation (You)

    const ticket = {
      title,
      body,
      department: departmentID,
      subDepartment: subDepartmentID,
      priority,
    };

    const res = await fetch("/api/tickets", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(ticket),
    });

    if (res.status === 201) {
      Swal.fire({
        title: "تیکت شما با موفقیت ثبت شد",
        icon: "success",
        confirmButtonText: "مشاهده تیکت‌ها",
      }).then(() => {
        location.replace("/my-account/tickets");
      });
    }
  };

  return (
    <div className="mt-8 ">
      <div className="w-full flex flex-col gap-4">
        <div className="flex gap-4">
          <div className="w-1/2">
            <label htmlFor="department" className="text-secondary">
              دپارتمان
            </label>
            <select
              className="bg-primary_bg border  border-neutral-gray-5 focus-visible:border-primary hover:border-neutral-gray-8  w-full outline-none rounded-lg p-3 text-sm "
              onChange={(event) => setDepartmentID(event.target.value)}
            >
              <option value={-1}>لطفا دپارتمان را انتخاب نمایید</option>

              {departments.map((department) => (
                <option key={department._id} value={department._id}>
                  {department.title}
                </option>
              ))}
            </select>
          </div>

          <div className="w-1/2">
            <label htmlFor="subDepartments" className="text-secondary">
              نوع تیکت
            </label>
            <select
              className="bg-primary_bg border  border-neutral-gray-5 focus-visible:border-primary hover:border-neutral-gray-8  w-full outline-none rounded-lg p-3 text-sm "
              onChange={(event) => setSubDepartmentID(event.target.value)}
            >
              <option value={-1}>لطفا نوع تیکت را انتخاب نمایید</option>

              {subDepartments.map((subDepartment) => (
                <option key={subDepartment._id} value={subDepartment._id}>
                  {subDepartment.title}{" "}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="flex gap-4">
          <div className="w-1/2">
            <label htmlFor="title" className="text-secondary">
              عنوان تیکت
            </label>
            <input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              type="text"
              className="bg-primary_bg border  border-neutral-gray-5 focus-visible:border-primary hover:border-neutral-gray-8  w-full outline-none rounded-lg p-3 text-sm "
            />
          </div>

          <div className="w-1/2">
            <label htmlFor="priority" className="text-secondary">
              سطح اولویت
            </label>
            <select
              className="bg-primary_bg border  border-neutral-gray-5 focus-visible:border-primary hover:border-neutral-gray-8  w-full outline-none rounded-lg p-3 text-sm "
              onChange={(event) => setPriority(event.target.value)}
            >
              <option value={-1}>لطفا یک مورد را انتخاب نمایید</option>
              <option value={1}>کم</option>
              <option value={2}>متوسط</option>
              <option value={3}>بالا</option>
            </select>
          </div>
        </div>

        <div className="mt-8 w-full">
          <label htmlFor="body" className="text-secondary">
            محتوای تیکت
          </label>
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            className="bg-primary_bg w-full border border-neutral-gray-5 focus-visible:border-primary hover:border-neutral-gray-8 outline-none rounded-lg p-3 text-sm mt-1"
            id="body"
            rows={8}
            cols={45}
          ></textarea>
        </div>

        <div className="mt-4 w-full">
          <button
            className={`mr-0 text-sm transition-all duration-200  py-2 px-5 rounded-sm text-white bg-primary hover:mr-1 flex items-center`}
            name="submit"
            onClick={sendTicket}
          >
            <PaperAirplaneIcon className="size-5"/> ارسال تیکت 
          </button>
        </div>
      </div>
    </div>
  );
}

export default SendTicket;
