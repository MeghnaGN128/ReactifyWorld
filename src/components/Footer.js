import React from "react";

export default function Footer() {
  return (
    <footer style={{padding:12,background:'#269dbdff',textAlign:'center'}}>
      <small>© {new Date().getFullYear()} My React App</small>
    </footer>
  );
}
