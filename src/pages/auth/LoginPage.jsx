import { Button, Card, Checkbox, Form, Input, message, notification } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router';

const LoginPage = () => {
    const navigate = useNavigate();
  const onFinish = (values) => {
    fetch("http://localhost:3000/api/login", {
        method: "POST",
        headers: {
            "Accept": "application/json",
            "Content-Type":"application/json"
        },
        body: JSON.stringify(values)
    }).then((res)=>{
        res.json().then((data)=>{
            console.log(data)
            if(data.token){
                localStorage.setItem("token", data.token);
                navigate("/");
            }else{
                notification.error({
                    message:data.message
                })
            }
        })
    })
  };

  const onFinishFailed = (errorInfo) => {
    console.log('Failed:', errorInfo);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center px-4">
      <Card
        className="w-full max-w-md shadow-2xl border-0 rounded-2xl overflow-hidden"
        bodyStyle={{ padding: '40px 32px' }}
      >
        {/* Logo / Title Area */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center shadow-lg">
            <span className="text-white text-3xl font-bold">L</span>
          </div>
          <h2 className="text-3xl font-bold text-gray-800">Welcome Back</h2>
          <p className="text-gray-500 mt-2">Sign in to continue</p>
        </div>

        <Form
          name="login"
          initialValues={{ remember: true }}
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          layout="vertical"
          size="large"
        >
          <Form.Item
            name="email"
            rules={[{ required: true, message: 'Please enter your email!' }, {type: "email", message: "Please enter a valid mail"}]}
          >
            <Input
              prefix={<UserOutlined className="text-gray-400 mr-2" />}
              placeholder="Username or Email"
              className="rounded-lg py-3"
            />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: 'Please enter your password!' }]}
          >
            <Input.Password
              prefix={<LockOutlined className="text-gray-400 mr-2" />}
              placeholder="Password"
              className="rounded-lg py-3"
            />
          </Form.Item>

          <Form.Item>
            <div className="flex items-center justify-between">
              <Form.Item name="remember" valuePropName="checked" noStyle>
                <Checkbox className="text-gray-700">Remember me</Checkbox>
              </Form.Item>
              <a href="#" className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                Forgot password?
              </a>
            </div>
          </Form.Item>

          <Form.Item className="mb-4">
            <Button
              type="primary"
              htmlType="submit"
              className="w-full h-12 text-base font-semibold bg-gradient-to-r from-blue-600 to-purple-600 border-0 rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
            >
              Sign In
            </Button>
          </Form.Item>

          <div className="text-center text-sm text-gray-600">
            Don't have an account?{' '}
            <a href="#" className="font-semibold text-blue-600 hover:underline">
              Sign up
            </a>
          </div>
        </Form>
      </Card>
    </div>
  );
};

export default LoginPage;