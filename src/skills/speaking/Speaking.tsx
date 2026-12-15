import { useState } from 'react';
import {
  Button,
  Card,
  Col,
  Divider,
  Drawer,
  Row,
  Space,
  Tag,
  Typography,
} from 'antd';
import {
  BookOutlined,
  CheckCircleOutlined,
  GlobalOutlined,
  MessageOutlined,
  RightOutlined,
} from '@ant-design/icons';

const { Title, Text, Paragraph } = Typography;

// COLORS
const colors = {
  primary: '#2457a6',
  dark: '#102a56',
  background: '#f5f7fb',
  text: '#25324b',
  secondary: '#8b95a7',
};

// LEVEL DATA
const levelData = {
  a0: {
    title: 'A0',
    name: 'Beginner / Starter',
    color: '#8c8c8c',
    light: '#f5f5f5',
    description: [
      'Вы знаете алфавит, можете считать по-английски.',
      'Вы можете сообщать время и дату на английском языке.',
      'Вы можете сказать о себе несколько простых предложений.',
      'Вы можете ответить на элементарные вопросы о себе, своем хобби.',
      'Вы знаете названия некоторых профессий, стран мира, национальностей.',
      'Вы можете знакомиться с людьми, используя несколько простых фраз.',
      'Вы можете поддержать разговор и поговорить о погоде.',
      'Вы можете сделать базовые покупки в магазине и заказать блюдо в ресторане.',
    ],
    topics: [
      'Знакомство',
      'Семья и друзья',
      'Люди, страны и национальности',
      'Числа и цвета',
      'Еда и напитки',
      'Работа',
      'Хобби',
      'Распорядок дня',
      'Погода',
      'Путешествия',
      'Посещение магазинов и ресторанов',
      'Деньги',
      'Одежда',
      'В гостинице, на заправке, в офисе',
    ],
  },

  a1: {
    title: 'A1',
    name: 'Elementary',
    color: '#1677ff',
    light: '#eaf3ff',
    description: [
      'Вы можете рассказать о себе, своей семье и доме несколькими простыми предложениями.',
      'Вы знаете, как рассказать о своих предпочтениях и увлечениях.',
      'Вы с легкостью описываете ваш рабочий день и отдых в выходные.',
      'Вы можете поделиться собеседником о своих планах на отпуск.',
      'Вы можете совершать покупки в магазине за границей или общаться с персоналом в отеле в пределах знакомой вам лексики.',
      'Вы можете говорить на простые бытовые темы.',
      'Вы можете отвечать на простые вопросы в рамках знакомых вам тем.',
    ],
    topics: [
      'About myself and my family',
      'Countries and Nationalities',
      'Personal Preferences (likes/dislikes)',
      'Jobs',
      'Daily Routine',
      'Holidays',
      'The weather',
      'Food and drinks',
      'Sports and fitness',
      'Music and Films',
      'Houses and Furniture',
      'Places in city',
      'Transport',
      'In shops (clothes, coffee)',
      'Dates and Numbers',
      'Describing a person',
    ],
  },

  a2: {
    title: 'A2',
    name: 'Pre-Intermediate',
    color: '#722ed1',
    light: '#f5edff',
    description: [
      'Вы говорите довольно четко, обладаете правильным произношением.',
      'Вы можете составить рассказ из 15-18 предложений о себе, своей семье, вкусах, взглядах, профессии, хобби.',
      'Вы знаете, что глагол с предлогом может иметь какое-то специфическое значение, а не переводиться дословно (фразовые глаголы).',
      'Вы понимаете главную мысль бытовой англоязычной речи, даже если вам неизвестны некоторые слова в ней.',
      'Вы можете общаться с носителем языка, если он строит беседу в рамках знакомых вам слов.',
      'Если вы не можете вспомнить какое-то слово, то не теряетесь, а объясняете его значение своими словами.',
    ],
    topics: [
      'Family relationships and friendship',
      'Life stages and events',
      'Appearance and Personality',
      'Jobs, profession and workplaces',
      'Daily (everyday) activities',
      'Household objects',
      'Hobbies (sport, music)',
      'Food and health',
      'Holidays and travelling',
      'City life',
      'Transport',
      'Clothes and shopping',
      'Climate and weather',
      'Education',
      'Fears and phobias',
      'Animals',
      'News',
    ],
  },

  b1: {
    title: 'B1',
    name: 'Intermediate',
    color: '#08979c',
    light: '#e6fffb',
    description: [
      'Вы говорите четко, обладаете хорошим произношением, окружающие понимают вашу речь.',
      'Вы понимаете, где делать логические паузы в предложениях, в какой части предложения повышать или понижать голос.',
      'Вы говорите довольно бегло, не делаете длительные паузы во время разговора.',
      'Вы можете описывать внешность, рассказывать о своем образовании и опыте работы, выражаете свое мнение по разным вопросам, можете говорить практически на любую тему.',
      'Вы используете в речи фразовые глаголы и некоторые идиомы.',
      'Вы не упрощаете речь, используете довольно сложные грамматические конструкции: разные типы условных предложений, пассивный залог, различные времена, косвенную речь.',
    ],
    topics: [
      'Family and Personality',
      'Describing people’s appearance and character',
      'Jobs, Money and Success',
      'Business',
      'Education',
      'Modern manners',
      'Transport and travelling',
      'Places to live',
      'Nature and environment',
      'Climate and natural disasters',
      'Communication',
      'Television and media',
      'Cinema and movies',
      'Art',
      'Shopping',
      'Food and restaurants',
      'Lifestyle',
      'Sport',
      'Friendship',
      'Challenges and success',
      'Good and bad luck',
      'Crime and punishment',
    ],
  },
};

type LevelKey = keyof typeof levelData;

// LEVEL CARD
const LevelCard = ({
  level,
  onClick,
}: {
  level: LevelKey;
  onClick: () => void;
}) => {
  const data = levelData[level];

  return (
    <Card
      hoverable
      bordered={false}
      onClick={onClick}
      style={{
        borderRadius: 18,
        borderTop: `4px solid ${data.color}`,
        height: '100%',
        cursor: 'pointer',
        boxShadow: '0 5px 22px rgba(20,40,80,0.055)',
        transition: 'all 0.25s ease',
      }}
      styles={{
        body: { padding: 22 },
      }}
    >
      <Space
        style={{
          width: '100%',
          justifyContent: 'space-between',
          marginBottom: 16,
        }}
      >
        <Tag
          style={{
            background: data.light,
            color: data.color,
            border: 'none',
            borderRadius: 7,
            fontWeight: 700,
            fontSize: 13,
            padding: '4px 11px',
          }}
        >
          {data.title}
        </Tag>

        <RightOutlined style={{ color: data.color }} />
      </Space>

      <Title level={3} style={{ margin: '0 0 4px', color: colors.text }}>
        {data.name}
      </Title>

      <Text type="secondary">
        {data.description.length} критериев
      </Text>

      <Divider style={{ margin: '18px 0 12px' }} />

      <Space size={6}>
        <BookOutlined style={{ color: data.color }} />
        <Text type="secondary" style={{ fontSize: 13 }}>
          {data.topics.length} тем для изучения
        </Text>
      </Space>

      <div style={{ marginTop: 16 }}>
        <Text
          strong
          style={{ color: data.color, fontSize: 13 }}
        >
          Посмотреть программу
        </Text>
      </div>
    </Card>
  );
};

export const MainEnglish = () => {
  return (
    <>
      <Card
        bordered={false}
        style={{
          borderRadius: 18,
          marginBottom: 25,
          boxShadow: '0 4px 18px rgba(20,40,80,0.04)',
        }}
        styles={{ body: { padding: 24 } }}
      >
        <Paragraph style={{ color: '#596579', marginBottom: 12 }}>
          Изучение английского языка состоит из нескольких взаимосвязанных направлений. Для полноценного владения языком необходимо развивать не только понимание письменной и устной речи, но и способность самостоятельно выражать свои мысли.
          Основные направления: Reading, Writing, Listening, Speaking, Grammar и Vocabulary. Они дополняют друг друга и вместе формируют полноценный языковой навык.
        </Paragraph>
      </Card>

      <Speaking />
    </>
  )
}

// MAIN COMPONENT
export const Speaking = () => {
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [selectedLevel, setSelectedLevel] = useState<LevelKey>('a1');

  const openLevel = (level: LevelKey) => {
    setSelectedLevel(level);
    setDrawerVisible(true);
  };

  const currentLevel = levelData[selectedLevel];

  return (
    <div
      style={{
        maxWidth: 1050,
        margin: '0 auto',
        padding: '12px 20px 35px',
        background: colors.background,
        borderRadius: 22,
        color: colors.text,
      }}
    >
      {/* HEADER */}
      <div
        style={{
          background: 'linear-gradient(120deg, #102a56, #2457a6)',
          borderRadius: 22,
          padding: '34px 30px',
          color: '#fff',
          marginBottom: 25,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            right: -25,
            top: -55,
            width: 220,
            height: 220,
            borderRadius: '50%',
            border: '35px solid rgba(255,255,255,0.055)',
          }}
        />

        <Tag
          color="blue"
          style={{
            background: 'rgba(255,255,255,0.15)',
            border: 'none',
            color: '#fff',
            marginBottom: 14,
          }}
        >
          ENGLISH LEARNING
        </Tag>

        <Title
          level={2}
          style={{
            color: '#fff',
            margin: '0 0 10px',
            position: 'relative',
          }}
        >
          <MessageOutlined /> Speaking
        </Title>

        <Paragraph
          style={{
            color: '#c5d6f3',
            margin: 0,
            maxWidth: 650,
            fontSize: 15,
            position: 'relative',
          }}
        >
          Развитие разговорного английского языка.
          От первых простых предложений до свободного общения
          на различные темы.
        </Paragraph>
      </div>

      {/* LEVELS */}
      <div style={{ marginBottom: 30 }}>
        <div style={{ marginBottom: 18 }}>
          <Title level={4} style={{ marginBottom: 5 }}>
            <BookOutlined style={{ color: colors.primary }} /> Программа Speaking
          </Title>

          <Text type="secondary">
            Выбери уровень, чтобы посмотреть критерии и список тем.
          </Text>
        </div>

        <Row gutter={[14, 14]}>
          <Col xs={24} sm={12}>
            <LevelCard level="a0" onClick={() => openLevel('a0')} />
          </Col>

          <Col xs={24} sm={12}>
            <LevelCard level="a1" onClick={() => openLevel('a1')} />
          </Col>

          <Col xs={24} sm={12}>
            <LevelCard level="a2" onClick={() => openLevel('a2')} />
          </Col>

          <Col xs={24} sm={12}>
            <LevelCard level="b1" onClick={() => openLevel('b1')} />
          </Col>
        </Row>
      </div>

      {/* SOURCES */}
      <Card
        bordered={false}
        style={{ borderRadius: 18 }}
        styles={{ body: { padding: 22 } }}
      >
        <Title level={5} style={{ marginTop: 0 }}>
          <GlobalOutlined style={{ color: colors.primary }} /> Источники вдохновения
        </Title>

        <Paragraph type="secondary">
          Материалы для изучения разговорного английского:
        </Paragraph>

        <Space wrap size={[8, 10]}>
          {[
            {
              name: 'Beginner',
              url: 'https://rushengl.com/read.php?level=3&type=3',
            },
            {
              name: 'Elementary',
              url: 'https://rushengl.com/read.php?level=4&type=3',
            },
            {
              name: 'Pre-Intermediate',
              url: 'https://rushengl.com/read.php?level=5&type=3',
            },
            {
              name: 'Pre-Intermediate +',
              url: 'https://rushengl.com/read.php?level=6&type=3',
            },
          ].map((source) => (
            <Button
              key={source.name}
              type="default"
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{ borderRadius: 9 }}
            >
              {source.name} <RightOutlined style={{ fontSize: 10 }} />
            </Button>
          ))}
        </Space>
      </Card>

      {/* DRAWER */}
      <Drawer
        title={
          <Space>
            <span
              style={{
                background: currentLevel.light,
                color: currentLevel.color,
                borderRadius: 8,
                padding: '5px 10px',
                fontWeight: 700,
              }}
            >
              {currentLevel.title}
            </span>
            <span>{currentLevel.name}</span>
          </Space>
        }
        placement="right"
        onClose={() => setDrawerVisible(false)}
        open={drawerVisible}
        width={520}
        styles={{
          body: {
            background: '#f7f9fc',
            padding: 22,
          },
          header: {
            padding: '18px 22px',
          },
        }}
      >
        {/* DESCRIPTION */}
        <Card
          bordered={false}
          style={{
            borderRadius: 15,
            marginBottom: 18,
          }}
          styles={{ body: { padding: 20 } }}
        >
          <Title level={5}>
            <CheckCircleOutlined style={{ color: currentLevel.color }} /> Что вы умеете
          </Title>

          <Divider style={{ margin: '12px 0' }} />

          <Space direction="vertical" size={13} style={{ width: '100%' }}>
            {currentLevel.description.map((item, index) => (
              <Space key={index} align="start">
                <CheckCircleOutlined
                  style={{
                    color: currentLevel.color,
                    marginTop: 4,
                  }}
                />

                <Text style={{ color: '#465268', lineHeight: 1.65 }}>
                  {item}
                </Text>
              </Space>
            ))}
          </Space>
        </Card>

        {/* TOPICS */}
        <Card
          bordered={false}
          style={{ borderRadius: 15 }}
          styles={{ body: { padding: 20 } }}
        >
          <Title level={5}>
            <BookOutlined style={{ color: currentLevel.color }} /> Список тем
          </Title>

          <Text type="secondary">
            Всего тем: {currentLevel.topics.length}
          </Text>

          <Divider style={{ margin: '12px 0' }} />

          <Space
            direction="vertical"
            size={10}
            style={{ width: '100%' }}
          >
            {currentLevel.topics.map((topic, index) => (
              <div
                key={index}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  background: '#f8fafc',
                  border: '1px solid #edf0f5',
                  padding: '11px 13px',
                  borderRadius: 10,
                }}
              >
                <span
                  style={{
                    minWidth: 27,
                    height: 27,
                    display: 'grid',
                    placeItems: 'center',
                    background: currentLevel.light,
                    color: currentLevel.color,
                    borderRadius: 8,
                    fontWeight: 700,
                    fontSize: 11,
                  }}
                >
                  {String(index + 1).padStart(2, '0')}
                </span>

                <Text style={{ color: '#344054' }}>
                  {topic}
                </Text>
              </div>
            ))}
          </Space>
        </Card>
      </Drawer>
    </div>
  );
};
