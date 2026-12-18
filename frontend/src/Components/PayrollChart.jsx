import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid
} from "recharts";

const PayrollChart = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get("http://localhost/hrms/backend/get_payroll_data.php")
      .then(response => {
        setData(response.data);
      })
      .catch(error => {
        console.error("Error fetching payroll data:", error);
      });
  }, []);

  return (
    <div>
     
    </div>
  );
};

export default PayrollChart;
