import DashboardHeader from '../../components/DashboardHeader';
import '../Dashboard.css';

const tips = [
  { id: 1, icon: '🪞', title: 'Always Check Mirrors', desc: 'Before any maneuver, check your rearview and side mirrors. Make it a habit for your students to scan mirrors every 5-8 seconds during driving.' },
  { id: 2, icon: '🚦', title: 'Traffic Signal Awareness', desc: 'Teach students to anticipate signal changes. Start slowing down when approaching a green light that has been green for a while.' },
  { id: 3, icon: '🅿️', title: 'Parallel Parking Technique', desc: 'Use the reference point method. Align side mirror with the rear bumper of the front car, then turn the wheel 1.5 turns toward the curb.' },
  { id: 4, icon: '🛞', title: 'Smooth Steering Control', desc: 'Teach the push-pull method for steering. Avoid crossing hands over the wheel. Keep hands at 9 and 3 position for best control.' },
  { id: 5, icon: '⚡', title: 'Emergency Braking', desc: 'Practice emergency stops in a safe area. Teach ABS awareness - keep pressing the brake firmly, don\'t pump in ABS-equipped cars.' },
  { id: 6, icon: '🌧️', title: 'Wet Road Driving', desc: 'Reduce speed by 30% in rain. Increase following distance to 4-5 seconds. Avoid sudden braking and sharp turns on wet surfaces.' },
  { id: 7, icon: '🏔️', title: 'Hill Driving Tips', desc: 'Use handbrake technique for hill starts. Teach proper gear selection for uphill and downhill driving. Never coast in neutral.' },
  { id: 8, icon: '🌙', title: 'Night Driving Safety', desc: 'Use low beams in city traffic. High beams for highways only when no oncoming traffic. Clean headlights for better visibility.' },
  { id: 9, icon: '🔄', title: 'Roundabout Navigation', desc: 'Always give way to traffic from the right. Signal before entering and exiting. Stay in your lane throughout the roundabout.' }
];

export default function TrainerTips() {
  return (
    <div className="page-wrapper">
      <DashboardHeader role="trainer" />
      <div className="dash-page">
        <div className="container">
          <div className="dash-page-header animate-fadeInUp">
            <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>💡 Training Tips</h1>
            <p style={{ color: 'var(--gray-500)' }}>Professional tips to enhance your training sessions</p>
          </div>

          <div className="tips-grid animate-fadeInUp stagger-1">
            {tips.map(tip => (
              <div className="tip-card" key={tip.id}>
                <div className="tip-card-icon">{tip.icon}</div>
                <h3>{tip.title}</h3>
                <p>{tip.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
