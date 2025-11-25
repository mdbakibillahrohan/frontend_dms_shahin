import React, { useState } from 'react';
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  UserOutlined,
  VideoCameraOutlined,
  UploadOutlined,
  DashboardOutlined,
  SettingOutlined,
  LogoutOutlined,
  BellOutlined,
} from '@ant-design/icons';
import { Button, Layout, Menu, theme, Avatar, Dropdown, Badge, Space } from 'antd';

const { Header, Sider, Content } = Layout;

const MainLayout = () => {
  const [collapsed, setCollapsed] = useState(false);
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  // Menú del perfil (dropdown)
  const userMenu = (
    <Menu
      items={[
        {
          key: '1',
          label: 'My Profile',
          icon: <UserOutlined />,
        },
        {
          key: '2',
          label: 'Settings',
          icon: <SettingOutlined />,
        },
        { type: 'divider' },
        {
          key: '3',
          label: 'Logout',
          icon: <LogoutOutlined />,
          danger: true,
        },
      ]}
    />
  );

  return (
    <Layout className="h-screen w-full overflow-hidden">
      {/* Sidebar */}
      <Sider
        trigger={null}
        collapsible
        collapsed={collapsed}
        width={280}
        collapsedWidth={80}
        className="shadow-2xl"
        style={{
          background: 'linear-gradient(180deg, #1e293b 0%, #0f172a 100%)',
          overflow: 'hidden',
          height: '100vh',
          position: 'fixed',
          left: 0,
          top: 0,
          bottom: 0,
          zIndex: 10,
        }}
      >
        {/* Logo */}
        <div className="h-16 flex items-center justify-center px-4 mb-6 mt-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-white text-xl font-bold">A</span>
            </div>
            {!collapsed && (
              <span className="text-white text-2xl font-bold tracking-tight">
                AdminPro
              </span>
            )}
          </div>
        </div>

        {/* Menú */}
        <Menu
          theme="dark"
          mode="inline"
          defaultSelectedKeys={['1']}
          className="border-r-0"
          style={{ background: 'transparent' }}
          items={[
            {
              key: '1',
              icon: <DashboardOutlined className="text-lg" />,
              label: <span className="font-medium">Dashboard</span>,
            },
            {
              key: '2',
              icon: <UserOutlined className="text-lg" />,
              label: <span className="font-medium">Users</span>,
            },
            {
              key: '3',
              icon: <VideoCameraOutlined className="text-lg" />,
              label: <span className="font-medium">Media</span>,
            },
            {
              key: '4',
              icon: <UploadOutlined className="text-lg" />,
              label: <span className="font-medium">Uploads</span>,
            },
          ]}
        />
      </Sider>

      {/* Main Layout */}
      <Layout className={collapsed ? 'ml-20' : 'ml-72'} style={{ transition: 'margin 0.2s' }}>
        {/* Header */}
        <Header
          className="px-6 shadow-md border-b border-gray-100"
          style={{ background: colorBgContainer, padding: 0 }}
        >
          <div className="flex items-center justify-between h-full">
            <Button
              type="text"
              icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              onClick={() => setCollapsed(!collapsed)}
              className="text-xl w-16 h-16 hover:bg-gray-100 rounded-full"
            />

            {/* Right side - User & Notifications */}
            <Space size={24}>
              <Badge count={5} size="small">
                <Button
                  type="text"
                  icon={<BellOutlined className="text-xl" />}
                  className="hover:bg-gray-100 rounded-full w-12 h-12"
                />
              </Badge>

              <Dropdown overlay={userMenu} trigger={['click']} placement="bottomRight">
                <div className="flex items-center space-x-3 cursor-pointer hover:bg-gray-100 px-3 py-2 rounded-xl transition">
                  <Avatar
                    size={40}
                    src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin"
                    className="ring-2 ring-blue-500 ring-offset-2"
                  />
                  {!collapsed && (
                    <div className="text-left">
                      <p className="text-sm font-semibold text-gray-800">John Doe</p>
                      <p className="text-xs text-gray-500">Administrator</p>
                    </div>
                  )}
                </div>
              </Dropdown>
            </Space>
          </div>
        </Header>

        {/* Content */}
        <Content
          className="m-6"
          style={{
            background: '#f8fafc',
            borderRadius: borderRadiusLG,
            overflow: 'auto',
            boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
          }}
        >
          <div className="p-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome back!</h1>
            <p className="text-gray-600">Select an option from the sidebar to get started.</p>

            {/* Example Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow border border-gray-100"
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl mb-4" />
                  <h3 className="text-lg font-semibold text-gray-800">Card {i}</h3>
                  <p className="text-gray-500 text-sm mt-1">Beautiful example content</p>
                </div>
              ))}
            </div>
          </div>
        </Content>
      </Layout>
    </Layout>
  );
};

export default MainLayout;