
import {
    Alert,
    Card,
    Col,
    Row,
    Space,
    Typography,
} from 'antd';

import {
    AudioOutlined,
    BookOutlined,
    FileTextOutlined,
    MessageOutlined,
    StarOutlined,
    TrophyOutlined,
} from '@ant-design/icons';

import { Speaking } from './speaking/Speaking';
import './english.css';

const { Title, Text, Paragraph } = Typography;

// =========================================
// SKILL CARD
// =========================================

type SkillCardProps = {
  icon: React.ReactNode;
  name: string;
  level: string;
  color: string;
};

const SkillCard = ({
  icon,
  name,
  level,
  color,
}: SkillCardProps) => (
  <Card bordered={false} className="english-card english-skill-card">
    <Space align="center" size={13}>
      <div
        className="english-skill-icon"
        style={{
          background: `${color}15`,
          color,
        }}
      >
        {icon}
      </div>

      <div>
        <Text className="english-skill-name">
          {name}
        </Text>

        <div
          className="english-skill-level"
          style={{ color }}
        >
          {level}
        </div>
      </div>
    </Space>
  </Card>
);

// =========================================
// MAIN ENGLISH PAGE
// =========================================

export const MainEnglish = () => {
  return (
    <div className="english-page">

      {/* HERO */}

      <section className="english-hero">
        <div className="english-hero-content">
          <div className="english-hero-label">
            MY ENGLISH JOURNEY
          </div>

          <Title className="english-hero-title">
            My English Learning
          </Title>

          <Paragraph className="english-hero-description">
            Английский язык — это не один навык, а целая система.
            Развивай понимание речи, чтение, письмо и разговорную
            практику, постепенно переходя к более высокому уровню.
          </Paragraph>
        </div>
      </section>

      {/* INTRODUCTION */}

      <Card
        bordered={false}
        className="english-card english-intro"
      >
        <Paragraph className="english-intro-text">
          Изучение английского языка состоит из нескольких
          взаимосвязанных направлений. Для полноценного владения
          языком необходимо развивать не только понимание письменной
          и устной речи, но и способность самостоятельно выражать
          свои мысли.

          Основные направления: Reading, Writing, Listening,
          Speaking, Grammar и Vocabulary. Они дополняют друг друга
          и вместе формируют полноценный языковой навык.
        </Paragraph>
      </Card>

      {/* CURRENT LEVEL */}

      <section className="english-section">
        <div className="english-section-heading">
          <div className="english-section-icon">
            <TrophyOutlined />
          </div>

          <div>
            <Title className="english-section-title">
              Мой текущий уровень
            </Title>

            <Text className="english-section-description">
              Текущая оценка развития языковых навыков
            </Text>
          </div>
        </div>

        <Row gutter={[14, 14]}>
          <Col xs={12} sm={12} md={6}>
            <SkillCard
              icon={<BookOutlined />}
              name="Reading / Grammar"
              level="B1+"
              color="#2457a6"
            />
          </Col>

          <Col xs={12} sm={12} md={6}>
            <SkillCard
              icon={<FileTextOutlined />}
              name="Writing"
              level="B1-"
              color="#7952c7"
            />
          </Col>

          <Col xs={12} sm={12} md={6}>
            <SkillCard
              icon={<AudioOutlined />}
              name="Listening"
              level="A2"
              color="#08979c"
            />
          </Col>

          <Col xs={12} sm={12} md={6}>
            <SkillCard
              icon={<MessageOutlined />}
              name="Speaking"
              level="A2"
              color="#d46b08"
            />
          </Col>
        </Row>
      </section>

      {/* LEARNING STRATEGY */}

      <Alert
        className="english-strategy"
        showIcon
        type="info"
        icon={<StarOutlined />}
        message="Стратегия обучения"
        description={
          <>
            Главная рекомендация для достижения быстрых результатов —
            сосредоточиться на двух навыках: <strong>Speaking</strong>
            {' '}и <strong>Listening</strong>. Регулярная разговорная
            практика и аудирование помогут увереннее воспринимать
            английскую речь и выражать собственные мысли.
          </>
        }
      />

      {/* SPEAKING */}

      <Speaking />

    </div>
  );
};
