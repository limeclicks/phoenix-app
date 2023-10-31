import React from 'react';
import { Button, Col, ConfigProvider, Layout, Menu, Row } from 'antd';
import type { MenuProps } from 'antd';
import ExclusiveAgreement from '../../components/Artists/ExclusiveAgreement';
const { Sider, Content } = Layout;

const Agreement = () => {
  const items: MenuProps['items'] = ['Agreement'].map((text, index) => ({
    key: String(index + 1),
    label: text,
  }));

  return (
    <Layout style={{ paddingBottom: 0}}>
      <Sider width={250}>
        <ConfigProvider
          theme={{
            components: {
              Menu: {
                colorItemBgSelected: '#c1d72e',
                colorItemTextSelected: '#1a1c1d',
              }
            }
          }}
        >
          <Menu
            mode="inline"
            defaultSelectedKeys={['1']}
            defaultOpenKeys={['sub1']}
            style={{ height: '100%', paddingTop: 80 }}
            items={items}
          />
        </ConfigProvider>
        </Sider>
        <Content style={{ padding: '0 50px' }}>
          <ExclusiveAgreement />

          <div className="mt-5 mb-5">
            <Row justify={'center'}>
              <Col>
                <Button type="primary">
                  Accept
                </Button>
              </Col>
              <Col>
                <Button type="primary" style={{ backgroundColor: 'transparent', borderWidth: 1, borderColor: 'black', marginLeft: 20}}>
                  Decline
                </Button>
              </Col>
            </Row>
          </div>
        </Content>
    </Layout>
  )
};

export default Agreement;