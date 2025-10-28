import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface FAQItemProps {
  question: string;
  answer: string;
  index: number;
}

const FAQItem = ({ question, answer, index }: FAQItemProps) => {
  const [expanded, setExpanded] = useState(false);
  const [animation] = useState(new Animated.Value(0));

  const toggleExpand = () => {
    const toValue = expanded ? 0 : 1;
    
    Animated.timing(animation, {
      toValue,
      duration: 300,
      useNativeDriver: false,
    }).start();
    
    setExpanded(!expanded);
  };

  const heightInterpolate = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 500],
  });

  return (
    <TouchableOpacity
      style={styles.faqCard}
      onPress={toggleExpand}
      activeOpacity={0.7}
    >
      <View style={styles.questionContainer}>
        <View style={styles.questionNumber}>
          <Text style={styles.numberText}>{index + 1}</Text>
        </View>
        <Text style={styles.questionText}>{question}</Text>
        <Text style={styles.expandIcon}>{expanded ? '−' : '+'}</Text>
      </View>
      
      {expanded && (
        <Animated.View style={[styles.answerContainer]}>
          <Text style={styles.answerText}>{answer}</Text>
        </Animated.View>
      )}
    </TouchableOpacity>
  );
};

export default function FAQScreen() {
  const faqs = [
    {
      question: 'What technologies do you specialize in?',
      answer: 'I specialize in JavaScript, TypeScript, Python, React, Next.js, Node.js, ASP.NET Core, and AI/ML technologies like PyTorch and Hugging Face. I also have experience with databases like SQL Server, MySQL, and Supabase.',
    },
    {
      question: 'What type of projects do you work on?',
      answer: 'I work on a wide range of projects including full-stack web applications, AI/ML solutions, e-commerce platforms, corporate websites, and enterprise management systems. I enjoy tackling challenging problems across different domains.',
    },
    {
      question: 'Are you available for freelance work?',
      answer: 'Yes! I\'m currently available for freelance projects and collaborations. Feel free to reach out through the Contact page to discuss your project requirements.',
    },
    {
      question: 'What is your development approach?',
      answer: 'I follow modern development practices including clean code principles, responsive design, version control with Git, and iterative development. I prioritize user experience, performance, and maintainability in all my projects.',
    },
    {
      question: 'How long does it take to complete a project?',
      answer: 'Project timelines vary depending on complexity and requirements. Simple websites can take 2-4 weeks, while complex applications may take 2-3 months. I provide detailed timelines during project planning.',
    },
    {
      question: 'Do you work with teams or solo?',
      answer: 'I have experience with both! During my internship at IHS Towers, I collaborated with teams of developers. I\'m comfortable working independently or as part of a development team.',
    },
    {
      question: 'What is your experience with AI/ML?',
      answer: 'I have hands-on experience building AI-powered applications using PyTorch and Hugging Face Transformers. I\'ve developed projects like MindWell AI and Bishop AI featuring advanced In-Context Learning capabilities.',
    },
    {
      question: 'Can you help with existing projects?',
      answer: 'Absolutely! I can help with bug fixes, feature additions, code refactoring, performance optimization, and modernizing legacy codebases. I\'m experienced in understanding and improving existing systems.',
    },
    {
      question: 'What is your educational background?',
      answer: 'I\'m currently pursuing a B.Sc. in Software Engineering at Babcock University, Nigeria (expected graduation 2026). I supplement my formal education with continuous self-learning and practical project work.',
    },
    {
      question: 'How can I get in touch with you?',
      answer: 'You can reach me via email at wisdomthedev@gmail.com, call/text at +234 906 767 9407, or connect with me through the Contact page. I typically respond within 24 hours.',
    },
  ];

  const categories = [
    { name: 'Technical', icon: '💻', count: 3 },
    { name: 'Projects', icon: '🚀', count: 2 },
    { name: 'Availability', icon: '📅', count: 2 },
    { name: 'General', icon: '❓', count: 3 },
  ];

  return (
    <ScrollView style={styles.container}>
      <LinearGradient
        colors={['#667eea', '#764ba2']}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>FAQ</Text>
        <Text style={styles.headerSubtitle}>Frequently Asked Questions</Text>
      </LinearGradient>

      <View style={styles.content}>
        <View style={styles.introCard}>
          <Text style={styles.introEmoji}>💬</Text>
          <Text style={styles.introTitle}>Got Questions?</Text>
          <Text style={styles.introText}>
            Here are answers to common questions about my work, skills, and availability. 
            Can't find what you're looking for? Feel free to contact me directly!
          </Text>
        </View>

        <View style={styles.categoriesSection}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <View style={styles.categoriesGrid}>
            {categories.map((category, index) => (
              <View key={index} style={styles.categoryCard}>
                <Text style={styles.categoryIcon}>{category.icon}</Text>
                <Text style={styles.categoryName}>{category.name}</Text>
                <Text style={styles.categoryCount}>{category.count} Q&As</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.faqSection}>
          <Text style={styles.sectionTitle}>All Questions</Text>
          <Text style={styles.faqCount}>{faqs.length} frequently asked questions</Text>
          
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              index={index}
            />
          ))}
        </View>

        <View style={styles.ctaCard}>
          <LinearGradient
            colors={['#667eea', '#764ba2']}
            style={styles.ctaGradient}
          >
            <Text style={styles.ctaEmoji}>📧</Text>
            <Text style={styles.ctaTitle}>Still have questions?</Text>
            <Text style={styles.ctaText}>
              Don't hesitate to reach out! I'm always happy to discuss 
              your project or answer any questions you might have.
            </Text>
            <TouchableOpacity style={styles.ctaButton}>
              <Text style={styles.ctaButtonText}>Contact Me</Text>
            </TouchableOpacity>
          </LinearGradient>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    paddingTop: 50,
    paddingBottom: 25,
    paddingHorizontal: 16,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 6,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#fff',
    opacity: 0.9,
  },
  content: {
    padding: 16,
  },
  introCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  introEmoji: {
    fontSize: 40,
    marginBottom: 10,
  },
  introTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 8,
    textAlign: 'center',
  },
  introText: {
    fontSize: 13,
    color: '#64748b',
    lineHeight: 20,
    textAlign: 'center',
  },
  categoriesSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 14,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -6,
  },
  categoryCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    width: '47%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    margin: 6,
  },
  categoryIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  categoryName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 4,
  },
  categoryCount: {
    fontSize: 12,
    color: '#64748b',
  },
  faqSection: {
    marginBottom: 24,
  },
  faqCount: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 16,
  },
  faqCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  questionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  questionNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#f0f4ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  numberText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#667eea',
  },
  questionText: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    color: '#1e293b',
    lineHeight: 22,
  },
  expandIcon: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#667eea',
    marginLeft: 8,
  },
  answerContainer: {
    marginTop: 12,
    paddingLeft: 44,
    overflow: 'hidden',
  },
  answerText: {
    fontSize: 14,
    color: '#64748b',
    lineHeight: 22,
  },
  ctaCard: {
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 40,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  ctaGradient: {
    padding: 32,
    alignItems: 'center',
  },
  ctaEmoji: {
    fontSize: 48,
    marginBottom: 16,
  },
  ctaTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 12,
    textAlign: 'center',
  },
  ctaText: {
    fontSize: 14,
    color: '#fff',
    opacity: 0.9,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 24,
  },
  ctaButton: {
    backgroundColor: '#fff',
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 24,
  },
  ctaButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#667eea',
  },
});
