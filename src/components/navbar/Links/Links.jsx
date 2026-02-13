const Links = () => {
  const links = [
    {
      title: "Homepage",
      path: "/",
    },
    {
      title: "Dashboard",
      path: "/dashboard",
    },
    {
      title: "Settings",
      path: "/settings",
    },
    {
      title: "User",
      path: "/User",
    },
  ];

  return (
    <div>
        {links.map((link => (
        <link href={link.path} key={link.title}>{link.title}</link>

      )))}</div>
  )
}