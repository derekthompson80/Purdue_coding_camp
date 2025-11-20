export default function About() {
  return (
    <div className="card" style={{ textAlign: 'left', maxWidth: 900, margin: '0 auto' }}>
      <h2 style={{ textAlign: 'center' }}>About Cyberdyne Systems</h2>
      <p style={{ textAlign: 'center', fontSize: 14, color: '#666', fontStyle: 'italic' }}>
        (Fictional / Fan-Made)
      </p>
      
      <div style={{ marginTop: 24 }}>
        <p style={{ fontSize: 16, lineHeight: 1.6 }}>
          <strong>Welcome to Cyberdyne Systems.</strong> Pioneering the future of intelligent systems, advanced robotics, 
          and autonomous infrastructure. Our work transforms industries — from defense and aerospace to healthcare and 
          urban systems — by blending cutting-edge research with enterprise solutions.
        </p>

        <blockquote style={{ 
          borderLeft: '4px solid #646cff', 
          paddingLeft: 16, 
          marginLeft: 0, 
          fontStyle: 'italic',
          color: '#555'
        }}>
          "Engineering the next era of adaptive machines."
        </blockquote>

        <hr style={{ margin: '32px 0', border: 'none', borderTop: '1px solid #ddd' }} />

        <h3>Who We Are</h3>
        <p>
          Cyberdyne Systems is a global technology corporation focused on the design, development, and deployment of 
          advanced artificial intelligence, robotic platforms, and integrated systems. Founded by visionary scientists 
          and engineers, we combine industrial-scale manufacturing with a world-class research lab to accelerate 
          innovation that matters.
        </p>

        <hr style={{ margin: '32px 0', border: 'none', borderTop: '1px solid #ddd' }} />

        <h3>Our Mission</h3>
        <p>
          To create robust, trustworthy autonomous systems that enhance human capability, improve safety, and expand 
          what's possible — while adhering to rigorous ethical, legal, and safety standards.
        </p>

        <hr style={{ margin: '32px 0', border: 'none', borderTop: '1px solid #ddd' }} />

        <h3>Core Areas of Expertise</h3>
        <ul style={{ lineHeight: 1.8 }}>
          <li><strong>Autonomous Systems & Robotics:</strong> Mobile and humanoid platforms for industrial, medical, and defense applications.</li>
          <li><strong>Artificial Intelligence:</strong> Scalable machine learning systems for perception, planning, and adaptive control.</li>
          <li><strong>Cyber-Physical Integration:</strong> Secure hardware-software co-design for resilient, safety-critical deployments.</li>
          <li><strong>Advanced Materials & Actuation:</strong> Lightweight composites, precision actuators, and next-gen power systems.</li>
          <li><strong>Systems Engineering & Simulation:</strong> Digital twins, full-stack verification, and lifecycle management.</li>
        </ul>

        <hr style={{ margin: '32px 0', border: 'none', borderTop: '1px solid #ddd' }} />

        <h3>Our Values</h3>
        <ul style={{ lineHeight: 1.8 }}>
          <li><strong>Safety & Responsibility:</strong> We place human welfare at the center of design decisions.</li>
          <li><strong>Transparent Innovation:</strong> Open peer review, rigorous testing, and documented failure analysis.</li>
          <li><strong>Collaborative Excellence:</strong> Partnerships with universities, governments, and industry leaders.</li>
          <li><strong>Sustainable Impact:</strong> Engineering solutions mindful of environmental and societal consequences.</li>
        </ul>

        <hr style={{ margin: '32px 0', border: 'none', borderTop: '1px solid #ddd' }} />

        <h3>Notable Milestones</h3>
        <ul style={{ lineHeight: 1.8 }}>
          <li><strong>Early Research Era:</strong> Established world-class labs for adaptive control and cognitive architectures.</li>
          <li><strong>First Fielded Platforms:</strong> Deployed modular robotic systems for industrial inspection and disaster response.</li>
          <li><strong>Integrated AI Suites:</strong> Delivered scalable perception and autonomy stacks adopted in transportation and logistics.</li>
          <li><strong>Safety & Ethics Program:</strong> Launched independent oversight and transparent safety reporting across research programs.</li>
        </ul>

        <hr style={{ margin: '32px 0', border: 'none', borderTop: '1px solid #ddd' }} />

        <h3>Ethics & Oversight</h3>
        <p>
          Cyberdyne maintains a dedicated Ethics Review Board and multi-tiered safety governance for all R&D. High-risk 
          projects undergo independent third-party audit, mandatory containment testing, and public reporting of 
          non-classified safety findings. Our whistleblower and incident response procedures are designed to prioritize 
          rapid containment and human safety.
        </p>

        <hr style={{ margin: '32px 0', border: 'none', borderTop: '1px solid #ddd' }} />

        <h3>Careers</h3>
        <p>
          We recruit engineers, researchers, designers, and operations professionals who want to build responsibly. 
          Employees receive comprehensive training in systems safety, secure coding, and ethical AI. Interested 
          candidates can explore roles on our (fictional) Careers page.
        </p>

        <hr style={{ margin: '32px 0', border: 'none', borderTop: '1px solid #ddd' }} />

        <h3>Leadership</h3>
        <p>
          Our leadership team blends academic research experience with industrial systems delivery. (Profiles available 
          on the full company site for authorized audiences.)
        </p>

        <hr style={{ margin: '32px 0', border: 'none', borderTop: '1px solid #ddd' }} />

        <h3>Contact</h3>
        <p>
          For general inquiries, partnerships, or media requests, visit our (fictional) Contact page or connect with 
          our Corporate Communications team.
        </p>

        <div style={{ 
          marginTop: 32, 
          padding: 12, 
          backgroundColor: '#fff3cd', 
          borderRadius: 8,
          fontSize: 13,
          color: '#856404'
        }}>
          <strong>⚠️ Disclaimer:</strong> This page is a fan-created, fictional About entry inspired by the Terminator 
          universe. It is not an official document of any real company or media property.
        </div>
      </div>
    </div>
  );
}