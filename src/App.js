import React, { useState, useEffect} from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar, ResponsiveContainer, Legend } from 'recharts';
import { ChevronLeft, ChevronRight, Sparkles, TrendingUp, Calendar, Send, BrainCircuit} from 'lucide-react';
import { get as levenshtein } from "fast-levenshtein";
import './App.css';
import Marquee from "react-fast-marquee";
import AgentComp1 from './AgentComp1';
// import mockInsights2 from './currentInsights.json';
import mockInsights3 from './insights607.json';
import mockInsights1 from './insights614.json';
import mockInsights2 from './insights621.json';
// import mockInsights from './test.json';

// import MyComponent from "./MyComponent"
// import AgentPage from './AgentPage'

const baseLinePP = [
  { name: 'W1', CPP: 40, RPP: 48 },
  { name: 'W2', CPP: 30, RPP: 37 },
  { name: 'W3', CPP: 50, RPP: 58 },
  { name: 'W4', CPP: 20, RPP: 24 },
  { name: 'W5', CPP: 30, RPP: 34 },
  { name: 'W6', CPP: 40, RPP: 44 },
  { name: 'W7', CPP: 45, RPP: 50 },
  { name: 'W8', CPP: 25, RPP: 34 },
  { name: 'W9', CPP: 42, RPP: 49 },
  { name: 'W10', CPP: 23, RPP: 34 },
  { name: 'W11', CPP: 24, RPP: 25 },
  { name: 'W12', CPP: 23, RPP: 24 },
];

const baseLinePP2 = [
  { name: 'W1', CPP: 4, RPP: 5 },
  { name: 'W2', CPP: 3, RPP: 4 },
  { name: 'W3', CPP: 5, RPP: 6 },
  { name: 'W4', CPP: 2, RPP: 3 },
  { name: 'W5', CPP: 3, RPP: 4 },
  { name: 'W6', CPP: 4, RPP: 6 },
  { name: 'W7', CPP: 5, RPP: 6 },
  { name: 'W8', CPP: 5, RPP: 3 },
  { name: 'W9', CPP: 2, RPP: 4 },
  { name: 'W10', CPP: 3, RPP: 6 },
  { name: 'W11', CPP: 4, RPP: 5 },
  { name: 'W12', CPP: 3, RPP: 6 },
];


const baseBarData = [
  { name: 'W1',Revenue: 4500, Cost:4000,Profit:500 },
  { name: 'W2', Revenue: 5200 , Cost:4000,Profit:1200},
  { name: 'W3', Revenue: 6100 , Cost:4000,Profit:2100},
  { name: 'W4', Revenue: 4800 , Cost:4000,Profit:400},
  { name: 'W5', Revenue: 5800 , Cost:4000,Profit:1800},
  { name: 'W6', Revenue: 6200 , Cost:4000,Profit:2200},
  { name: 'W7', Revenue: 4300, Cost:4000,Profit:300 },
  { name: 'W8', Revenue: 5500 , Cost:4000, Profit:1500},
  { name: 'W9', Revenue: 6800 , Cost:4000,Profit:2800}
];

const baseBarData2 = [
  { name: 'W1', Revenue: 4200 , Cost:3000,Profit:1200},
  { name: 'W2', Revenue: 4800 , Cost:3900,Profit:900},
  { name: 'W3', Revenue: 5500 , Cost:4400,Profit:1100},
  { name: 'W4', Revenue: 3900 , Cost:4500,Profit:600},
  { name: 'W5', Revenue: 6200 , Cost:4200,Profit:2000},
  { name: 'W6', Revenue: 5800 , Cost:4000,Profit:1800},
  { name: 'W7', Revenue: 3800 , Cost:3200,Profit:600},
  { name: 'W8', Revenue: 4900 , Cost:4200,Profit:700},
  { name: 'W9', Revenue: 7200 , Cost:5200,Profit:2000}
];

const opeData = [
  { name: 'W1', Stops: 1800 , Mileage:3700},
  { name: 'W2', Stops: 2000 , Mileage:4150},
  { name: 'W3', Stops: 1900 , Mileage:3900},
  { name: 'W4', Stops: 2100 , Mileage:4200},
];

const UPSDashboard = () => {
  const [activeTab, setActiveTab] = useState('insights');
  const [weekRange, setWeekRange] = useState('Week of Feb 17 - Feb 23');
  const [showCalendar, setShowCalendar] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date(2025,2));
  const [qnaInput, setQnaInput] = useState('');
  const [qnaHistory, setQnaHistory] = useState([]);
  // const [selectedInsights, setSelectedInsights] = useState([])
  const [expandedCard, setExpandedCard] = useState(null);
  const [title, setTitle] = useState('Business Cockpit - US Domestic')
  const [rppTitle, setRppTile] = useState('RPP & CPP Trends - Total')
  const [revVolumeTitle, setRevVolumeTitle] = useState('RPP & CPP Trends - Total')
  // const [text, setText] = useState('Hello World!');
  // const [scrollPosition, setScrollPosition] = useState(0);

  // Scenario Simulator Parameters
  const [parameters, setParameters] = useState({
    param1: 100,
    param2: 68,
    param3: 72,
    param4: 'ALL',
    param5: 'ALL',
    param6: 'ALL',
    param7: 'ALL'
  });

  // Mock data for charts that updates based on parameters
  const [lineChartData, setLineChartData] = useState([]);
  const [barChartData, setBarChartData] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [userInput, setUserInput] = useState("");
  //const [yourAnswer, setYourAnswer] = useState("");

const [topInsightsSection, setTopInsightsSection] = useState(
  mockInsights1.find((item) => item.section === "Top Insights")
);
const [standardInsightsSection, setStandardInsightsSection] = useState(
  mockInsights1.find((item) => item.section === "Standard Insights")
);
const [emergingIPatternsSection, setEmergingIPatternsSection] = useState(
  mockInsights1.find((item) => item.section === "Trend Insights")
);


  useEffect(() => {
    const multiplier1 = parameters.param1/50 
    const productFactor = parameters.param6==='ALL'? 1: .8
    const industryFactor = parameters.param7==='ALL'? 1: .9
    const segmentFactor= parameters.param7==='ALL'? 1: .95;
    const customerFactor = parameters.param4==='ALL'? 1: .7;
    
    const selectedLineData = parameters.param5 === 'ALL' ? baseLinePP : baseLinePP2;
    const selectedBarData = parameters.param5 === 'ALL' ? baseBarData : baseBarData2;
    
  
    const newLineData = selectedLineData.map(item => ({
      ...item,
      CPP: Math.round(item.CPP * multiplier1 *productFactor * industryFactor * customerFactor * segmentFactor),
      RPP: Math.round(item.RPP * multiplier1 *productFactor * industryFactor * customerFactor * segmentFactor)
    }));
    
    const newBarData = selectedBarData.map(item => ({
      ...item,
      Revenue: Math.round(item.Revenue * multiplier1 * productFactor * industryFactor * customerFactor * segmentFactor),
      Cost: Math.round(item.Cost * multiplier1 * productFactor * industryFactor * customerFactor * segmentFactor),
      Profit: Math.round(item.Profit * multiplier1 * productFactor * industryFactor * customerFactor * segmentFactor )
    }));

    
    
    setLineChartData(newLineData);
    setBarChartData(newBarData);

      const mapping = {
      param4: parameters.param4,
      param5: parameters.param5,
      param6: parameters.param6,
      param7: parameters.param7,
    };
    const selected = Object.keys(mapping).filter(
      (key) => parameters[key] !== 'ALL'
    );
    if (selected.length === 0) {
      setRppTile('RPP & CPP - Total');
      setRevVolumeTitle('Revenue, Cost & Profit - Total')
    } else {
      const labels = selected.map((key) => mapping[key]);
      setRppTile(`RPP & CPP - ${labels.join(', ')}`);
      setRevVolumeTitle(`Revenue, Cost & Profit - ${labels.join(', ')}`)
      
    }

    // if (weekRange.substring(8,14)==='Jul 7'){
    //   alert("selected range match "+ weekRange.substring(8,14));
    //    setSelectedInsights(mockInsights2); 
    //   topInsightsSection.current = mockInsights1.find(
    //   (item) => item.section === "Top Insights"
    //   );
    // }
    // else {
    //    setSelectedInsights(mockInsights1); 
    //    alert("selected range"+ weekRange.substring(8,14));
    // }
    
    //   // topInsightsSection.current = selectedInsights.find(
    //   // (item) => item.section === "Top Insights"
    //   // );
    //   standardInsightsSection.current =selectedInsights.find(
    //   (item) => item.section === "Standard Insights"
    //   );

    //   emergingIPatternsSection.current = selectedInsights.find(
    //   (item) => item.section === "Trend Insights"
    //   // (item) => item.section === "Emerging Insights"
    //   );
      

      fetch("/questions.json")
        .then((res) => res.json())
        .then((data) => setQuestions(data))
        .catch((err) => console.error("Error loading questions:", err));
      

  }, [ parameters, parameters.param1, parameters.param2, parameters.param3, parameters.param4, parameters.param5, parameters.param6,parameters.param7]);


  useEffect(() => {
  const match = weekRange.match(/Week of (\w+ \d+)/);
  const startDate = match ? match[1] : "";
  let insightsData = mockInsights3;
   //alert("selected range"+ startDate);
  if (startDate === "Feb 17") {
    insightsData = mockInsights1;
  }
  else if (startDate === "Feb 10") {
    insightsData = mockInsights2;
  }
  else{
    insightsData = mockInsights3;
  }

  // setSelectedInsights(insightsData);
  setTopInsightsSection(insightsData.find((item) => item.section === "Top Insights"));
  setStandardInsightsSection(insightsData.find((item) => item.section === "Standard Insights"));
  setEmergingIPatternsSection(insightsData.find((item) => item.section === "Trend Insights"));
}, [weekRange]);
  

  const handleDateSelect = (date) => {
    setSelectedDate(date);
    const startOfWeek = new Date(date);
    
    const day = startOfWeek.getDay();
    const diff = startOfWeek.getDate() - day + (day === 0 ? -6 : 1);
    startOfWeek.setDate(diff);
    
    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 6);
    
    const formatDate = (d) => {
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      return `${months[d.getMonth()]} ${d.getDate()}`;
    };
    
    setWeekRange(`Week of ${formatDate(startOfWeek)} - ${formatDate(endOfWeek)}`);
    setSelectedDate(startOfWeek);
    setShowCalendar(false);

    //   setSelectedInsights(mockInsights1);  
    //   topInsightsSection = selectedInsights.find(
    //   (item) => item.section === "Top Insights"
    //   );
    //   standardInsightsSection = selectedInsights.find(
    //   (item) => item.section === "Standard Insights"
    //   );

    //   emergingIPatternsSection = selectedInsights.find(
    //   (item) => item.section === "Trend Insights"
    // );
  };

  const navigateWeek = (direction) => {
    const newDate = new Date(selectedDate);
    //alert("new date:",newDate);
    newDate.setDate(selectedDate.getDate() + (direction * 7));
    handleDateSelect(newDate);
  };

  // const CalendarWidget = () => {
  //   const today = new Date();
  //   const currentMonth = selectedDate.getMonth();
  //   const currentYear = selectedDate.getFullYear();
    
  //   const firstDay = new Date(currentYear, currentMonth, 1);
  //   const lastDay = new Date(currentYear, currentMonth + 1, 0);
  //   const daysInMonth = lastDay.getDate();
  //   const startingDay = firstDay.getDay();
    
  //   const days = [];
    
  //   // Empty cells for days before month starts
  //   for (let i = 0; i < startingDay; i++) {
  //     days.push(<div key={`empty-${i}`} className="calendar-day empty"></div>);
  //   }
    
  //   // Days of the month
  //   for (let day = 1; day <= daysInMonth; day++) {
  //     const date = new Date(currentYear, currentMonth, day);
  //     const isSelected = date.toDateString() === selectedDate.toDateString();
  //     const isToday = date.toDateString() === today.toDateString();
      
  //     const endOfWeek = new Date(selectedDate);
  //     endOfWeek.setDate(selectedDate.getDate() + 6);
  //     // const isEndOfWeek = date.toDateString() === endOfWeek.toDateString();
  //     const isInSelectedWeek = date >= selectedDate && date <= endOfWeek;

  //     days.push(
  //       <div
  //         key={day}
  //         // className={`calendar-day ${isSelected ? 'selected' : ''} ${isToday ? 'today' : ''}`}
  //         // className={`calendar-day ${isSelected ? 'selected' : ''} ${isEndOfWeek ? 'selected' : ''} ${isToday ? 'today' : ''}`}
  //         className={`calendar-day ${isSelected ? 'selected' : ''} ${isInSelectedWeek ? 'week-selected' : ''} ${isToday ? 'today' : ''}`}
  //         onClick={() => handleDateSelect(date)}
  //       >
  //         {day}
  //       </div>
  //     );
  //   }
    
  //   const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
  //     'July', 'August', 'September', 'October', 'November', 'December'];
    
  //   return (
  //     <div className="calendar-widget">
  //       <div className="calendar-header">
  //         <button onClick={() => {
  //           const newDate = new Date(selectedDate);
  //           newDate.setMonth(currentMonth - 1);
  //           setSelectedDate(newDate);
  //         }}>
  //           <ChevronLeft className="icon" />
  //         </button>
  //         <span>{monthNames[currentMonth]} {currentYear}</span>
  //         <button onClick={() => {
  //           const newDate = new Date(selectedDate);
  //           newDate.setMonth(currentMonth + 1);
  //           setSelectedDate(newDate);
  //         }}>
  //           <ChevronRight className="icon" />
  //         </button>
  //       </div>
  //       <div className="calendar-weekdays">
  //         {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
  //           <div key={day} className="calendar-weekday">{day}</div>
  //         ))}
  //       </div>
  //       <div className="calendar-grid">
  //         {days}
  //       </div>
  //     </div>
  //   );
  // };

// ...existing code...

const isNextWeekDisabled = () => {
  const maxDate = new Date(2025, 1, 23); // July 20, 2025
  const nextWeek = new Date(selectedDate);
  nextWeek.setDate(selectedDate.getDate() + 7);
  return nextWeek > maxDate;
};

const removeDecimals = (text) => {
  // Replace numbers with decimals with their integer part
  return text.replace(/\d+\.\d+/g, (match) => {
    return Math.round(Number(match)).toString();
  });
};

const CalendarWidget = () => {
  const today = new Date();
  const currentMonth = selectedDate.getMonth();
  const currentYear = selectedDate.getFullYear();

  const firstDay = new Date(currentYear, currentMonth, 1);
  const lastDay = new Date(currentYear, currentMonth + 1, 0);
  const daysInMonth = lastDay.getDate();
  const startingDay = firstDay.getDay();

  const days = [];

  // Set the max selectable date to July 20, 2025
  const maxDate = new Date(2025, 5, 28); // Month is 0-indexed: 6 = July

  // Empty cells for days before month starts
  for (let i = 0; i < startingDay; i++) {
    days.push(<div key={`empty-${i}`} className="calendar-day empty"></div>);
  }

  // Days of the month
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(currentYear, currentMonth, day);
    const isSelected = date.toDateString() === selectedDate.toDateString();
    const isToday = date.toDateString() === today.toDateString();
    const endOfWeek = new Date(selectedDate);
    endOfWeek.setDate(selectedDate.getDate() + 6);
    const isInSelectedWeek = date >= selectedDate && date <= endOfWeek;

    // Disable days after July 20, 2025
    const isDisabled = date > maxDate;

    days.push(
      <div
        key={day}
        className={`calendar-day ${isSelected ? 'selected' : ''} ${isInSelectedWeek ? 'week-selected' : ''} ${isToday ? 'today' : ''} ${isDisabled ? 'disabled' : ''}`}
        onClick={() => !isDisabled && handleDateSelect(date)}
        style={isDisabled ? { pointerEvents: 'none', opacity: 0.4, background: '#eee' } : {}}
      >
        {day}
      </div>
    );
  }

  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'];

  return (
    <div className="calendar-widget">
      <div className="calendar-header">
        <button onClick={() => {
          const newDate = new Date(selectedDate);
          newDate.setMonth(currentMonth - 1);
          setSelectedDate(newDate);
        }}>
          <ChevronLeft className="icon" />
        </button>
        <span>{monthNames[currentMonth]} {currentYear}</span>
        <button onClick={() => {
          const newDate = new Date(selectedDate);
          newDate.setMonth(currentMonth + 1);
          setSelectedDate(newDate);
        }}>
          <ChevronRight className="icon" />
        </button>
      </div>
      <div className="calendar-weekdays">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
          <div key={day} className="calendar-weekday">{day}</div>
        ))}
      </div>
      <div className="calendar-grid">
        {days}
      </div>
    </div>
  );
};
// ...existing code...

  const handleParameterChange = (param, value) => {
    setParameters(prev => ({
      ...prev,
      [param]: value
    }));
   
   
  };

  //Handle Q&A 
  // const handleQnaSubmit = () => {
  //   if (qnaInput.trim()) {

  //   // if (qnaInput.length === 0) {
  //   //       setYourAnswer("Questions not loaded yet.");
  //   //     }
  //     //   let minDistance = Infinity;
  //     //   let closest = null;
  //     //   questions.forEach((q) => {
         
  //     //     const distance = levenshtein(userInput.toLowerCase(), q.question.toLowerCase());
  //     //     if (distance < minDistance) {
  //     //       minDistance = distance;
  //     //       closest = q;
  //     //     }
  //     //   });
  //     //   let ans='';
  //     //   if (closest) {
  //     //    setYourAnswer(closest.answer);
  //     //    ans=closest.answer;

  //     //   } else {
  //     //     setYourAnswer("No matching question found.");
  //     //     ans= "No matching question found.";
  //     //   }

  //     // const newEntry = {
  //     //   question: qnaInput,
  //     //   answer: ans,
  //     //   timestamp: new Date().toLocaleTimeString()
  //     // };
  //     const newEntry = {
  //       question: qnaInput,
  //       answer: `You asked: "${qnaInput}". Based on the current data analysis, this appears to be related to US domestic volume trends. Our AI system is processing this query and will provide detailed insights shortly.`,
  //       timestamp: new Date().toLocaleTimeString()
  //     };


  //     setQnaHistory(prev => [...prev, newEntry]);
  //     setQnaInput('');
  //   }
  // };

  const handleQnaSubmit = async () => {
  if (qnaInput.trim()) {
    const loadingEntry = {
      question: qnaInput,
      answer: "Loading...",
      timestamp: new Date().toLocaleTimeString()
    };
    setQnaHistory(prev => [...prev, loadingEntry]);
    try {
      const response = await fetch(
        //"http://34.149.4.221:8080/qna_question?content-type=application/json",
         "https://bc-ups.nttsmartworld.com/qna_question?content-type=application/json",
        
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ question: qnaInput })
        }
      );
    // const response = await fetch(
    //     "/qna_question?content-type=application/json",
    //     {
    //       method: "POST",
    //       headers: { "Content-Type": "application/json" },
    //       body: JSON.stringify({ question: qnaInput })
    //     }
    //   );
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      const arr = typeof data === "string" ? JSON.parse(data) : data;
      const answer = Array.isArray(arr) ? arr[0]?.answer : arr.answer;
      // Now it's an array of objects
      const answerUpdated = removeDecimals(answer);
      //answer.replace(/\$(\d{1,3}(?:,\d{3})*)\.\d{2}/g, (match, p1) => `$${p1}`);

      //alert("Response received: " + answerUpdated);
      setQnaHistory(prev => [
        ...prev.slice(0, -1),
        {
          question: qnaInput,
          answer: answerUpdated || "No answer received.",
          timestamp: new Date().toLocaleTimeString()
        }
      ]);
    } catch (error) {
      console.error("Error fetching answer:", error);
      setQnaHistory(prev => [
        ...prev.slice(0, -1),
        {
          question: qnaInput,
          answer: "Error fetching answer.",
          timestamp: new Date().toLocaleTimeString()
        }
      ]);
    }
    setQnaInput('');
  }
};

  return (
    <div className="dashboard">
      {/* Header */}
      <div className="header">
        <div className="header-content">
          <div className="header-left">
            <img src="/ups-logo.svg" alt="UPS Logo" className="ups-logo" />
            <h1 style={{ fontSize:"52",fontWeight:'bold'}}>{title}</h1>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="nav-container">
        <div className="nav-content">
          <nav className="nav-tabs">
            <button
              onClick={() => {setActiveTab('insights')
                setTitle("Business Cockpit - US Domestic")
              }}
              className={`nav-tab ${activeTab === 'insights' ? 'active' : ''}`}
            >
              <Sparkles className="icon" />
              <span>Intelligent Insights</span>
            </button>
             <button
              onClick={() => {
                setActiveTab('agents')
                setTitle("Business Cockpit - US Domestic")}}
              className={`nav-tab ${activeTab === 'agents' ? 'active' : ''}`}
            >
              <BrainCircuit className="icon" />
              <span>Agents In Action</span>
            </button>
            <button
              onClick={() => {
                setActiveTab('simulator')
                setTitle("Business Cockpit - US Domestic")}}
              className={`nav-tab ${activeTab === 'simulator' ? 'active' : ''}`}
            >
              <TrendingUp className="icon" />
              <span>Scenario Simulator</span>
            </button>
            
          </nav>
        </div>
      </div>

      <div className="main-content">
        {activeTab === 'insights' && (
          <div className="insights-layout">
            {/* Main Content */}
            <div className="insights-main">
              {/* Week Selector */}
              <div className="week-selector">
                <div className="week-controls">
                  <button className="week-btn" onClick={() => navigateWeek(-1)}>
                    <ChevronLeft className="icon" />
                  </button>
                  <div className="week-display" onClick={() => setShowCalendar(!showCalendar)}>
                    <Calendar className="icon" />
                    <span>{weekRange}</span>
                  </div>
                  <button
                    className="week-btn"
                    onClick={() => navigateWeek(1)}
                    disabled={isNextWeekDisabled()}
                    style={isNextWeekDisabled() ? { opacity: 0.4, pointerEvents: 'none' } : {}}
                  >
                    <ChevronRight className="icon" />
                  </button>
                  {/* <button  className="week-btn" onClick={() => navigateWeek(1)}>
                    <ChevronRight className="icon" />
                  </button> */}

                </div>
                {showCalendar && (
                  <div className="calendar-container">
                    <CalendarWidget />
                  </div>
                )}
              </div>
               <div className="card">
                <div className="card-header">
                  <Sparkles className="icon" />
                  <h2>Standard Metrics</h2>
                </div>
                <div className="insights-grid">
                  {standardInsightsSection?.insights.map((insight, index) => (
                    // <div key={index} className="insight-card">
                    // <div key={index} className="insight-card" onClick={() => setSelectedInsight(insight.title)}>
                    <div key={index} 
                    className={`insight-card 
                      ${expandedCard === insight.headline ? 'expanded' : ''}
                      `} 
                    onClick={() => setExpandedCard(expandedCard === insight.headline ? null : insight.headline)}>
                      <h3>{insight.headline}</h3>
                      <p>{insight.subtext}</p>
                      {/* <div className="performance-bar">
                        <div className="performance-fill" style={{width: `${Math.random() * 40 + 60}%`}}></div>
                      </div>
                      <div className="chart-placeholder">
                        <div className="mini-chart">
                          <div className="chart-bar" style={{height: '20%'}}></div>
                          <div className="chart-bar" style={{height: '60%'}}></div>
                          <div className="chart-bar" style={{height: '40%'}}></div>
                          <div className="chart-bar" style={{height: '80%'}}></div>
                          <div className="chart-bar" style={{height: '30%'}}></div>
                        </div>
                      </div> */}
                      {expandedCard === insight.headline && (
                        <div className="expanded-content">
                          <h4>Detailed Analysis</h4>
                          <ul>
                            {insight.details?.map((detail, index) => (
                              <li key={index}>{detail}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Insights */}
              <div className="bottom-insights">
                {/* Top Insights */}
                <div className="card">
                  <div className="card-header">
                    <Sparkles className="icon" />
                    <h2>Top insights</h2>
                  </div>
                  <div className="insights-list">
                    {topInsightsSection?.insights.map((insight, index) => (
                      <div key={index} className="insight-item">
                        <div className="insight-icon">
                          <TrendingUp className="icon small" />
                        </div>
                        <p>{insight.details}</p>
                      </div>
                    ))}
                  </div>
                </div>

              {/* <div className="card">
                <div className="card-header">
                  <Sparkles className="icon" />
                  <h2>Top Insights</h2>
                </div>
                <div >
                  {topInsightsSection.insights.map((insight, index) => (
                   <div style={{height: '120px'}} key={index} 
                    className={` insight-card
                      ${expandedCard === insight.headline ? 'expanded' : ''}
                      `} 
                    onClick={() => setExpandedCard(expandedCard === insight.headline ? null : insight.headline)}>
                      
                      <h3>{insight.headline}</h3>
                      <p>{(insight.subtext).trim()}</p>
                      {expandedCard === insight.headline && (
                        <div className="expanded-content">
                          <h4>Detailed Analysis</h4>
                          <ul>
                            {insight.details?.map((detail, index) => (
                              <li key={index}>{detail}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div> */}


                {/* Emerging Patterns */}
                <div className="card">
                  <div className="card-header">
                    <Sparkles className="icon" />
                    <h2>Emerging Patterns</h2>
                  </div>
                  <div className="insights-list">
                    {emergingIPatternsSection?.insights.map((pattern, index) => (
                      <div key={index} className="insight-item">
                        <div className="insight-icon">
                          <Sparkles className="icon small" />
                        </div>
                        <p>{pattern.details}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>



            

            {/* AI Q&A Sidebar */}
            <div className="qna-sidebar">
              <div className="card">
                <div className="card-header">
                  <Sparkles className="icon" />
                  <h2>AI Q&A</h2>
                </div>
                <p className="qna-description">Description of what this is</p>
                
                <div className="qna-suggestions">
                  <div className="suggestion-card">
                    <p>How can we improve our strategies for US domestic volume?</p>
                  </div>
                  <div className="suggestion-card">
                    <p>What causes changes in US domestic volume trends?</p>
                  </div>
                </div>

                {/* Q&A History */}
                <div className="qna-history">
                  {qnaHistory.map((entry, index) => (
                    <div key={index} className="qna-entry">
                      <p className="question">Q: {entry.question}</p>
                      <p className="answer">A: {entry.answer}</p>
                      <p className="timestamp">{entry.timestamp}</p>
                    </div>
                  ))}
                </div>

                {/* Input */}
                <div className="qna-input">
                  <input
                    type="text"
                    value={qnaInput}
                    onChange={(e) => setQnaInput(e.target.value)}
                    placeholder="Ask something"
                    // onKeyPress={(e) => e.key === 'Enter' && handleQnaSubmit()}
                  />
                  <button onClick={handleQnaSubmit} className="send-btn">
                    <Send className="icon" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'simulator' && (
          <div className="simulator-layout">
            {/* Scenario Simulator Controls */}
            <div className="simulator-controls">
              <div className="card">
                <div className="card-header">
                  <TrendingUp className="icon" />
                  <h2>Scenario Simulator</h2>
                  {/* <div className="week-display">
                    <Calendar className="icon" />
                    <span>{weekRange}</span>
                  </div> */}
                   <div className="week-selector">
                  <div className="week-controls">
                    {/* <button className="week-btn" onClick={() => navigateWeek(-1)}>
                      <ChevronLeft className="icon" />
                    </button> */}
                    <div className="week-display" onClick={() => setShowCalendar(!showCalendar)}>
                      <Calendar className="icon" size={4} />
                      <span>{weekRange}</span>
                    </div>
                    {/* <button className="week-btn" onClick={() => navigateWeek(1)}>
                      <ChevronRight className="icon" />
                    </button> */}
                  </div>
                  {showCalendar && (
                    <div className="calendar-container" style={{marginLeft:'-100px'}}>
                      <CalendarWidget />
                    </div>
                  )}
                </div>
              </div>

                <div className="parameters">
                  {/* Parameter 1 */}
                  {/* <div className="parameter">
                    <label>ADV in Thousands</label>
                    <div className="slider-container">
                      <input
                        type="range"
                        min="-100000"
                        max="100000"
                        value={parameters.param1}
                        onChange={(e) => handleParameterChange('param1', parseInt(e.target.value))}
                        className="slider"
                      />
                      <span className="value">{parameters.param1}</span>
                    </div>
                  </div> */}

                  {/* Parameter 2 */}
                  {/* <div className="parameter">
                    <label>Parameter 2</label>
                    <div className="slider-container">
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={parameters.param2}
                        onChange={(e) => handleParameterChange('param2', parseInt(e.target.value))}
                        className="slider"
                      />
                      <span className="value">{parameters.param2}</span>
                    </div>
                  </div> */}

                  {/* Parameter 3 */}
                  {/* <div className="parameter">
                    <label>Parameter 3</label>
                    <div className="slider-container">
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={parameters.param3}
                        onChange={(e) => handleParameterChange('param3', parseInt(e.target.value))}
                        className="slider"
                      />
                      <span className="value">{parameters.param3}</span>
                    </div>
                  </div> */}
                  
                  {/* Parameters 6 & 7 */}
                  <div className="parameter-row">
                   <div className="parameter">
                      <label>Segment</label>
                      <select
                        value={parameters.param5}
                        onChange={(e) => handleParameterChange('param5', e.target.value)}
                        className="select-input"
                      >
                        <option>ALL</option>
                        <option>AMZ</option>
                        <option>SMB</option>
                        <option>DAP</option>
                        <option>ENT</option>
                      </select>
                    </div>
                     <div className="parameter">
                      <label>Product</label>
                      <select
                        value={parameters.param6}
                        onChange={(e) => handleParameterChange('param6', e.target.value)}
                        className="select-input"
                      >
                        <option>ALL</option>
                        <option>LWT</option>
                        <option>DEF</option>
                        <option>NDA</option>
                      </select>
                    </div>
                    
                  </div>

                  {/* Parameters 4 & 5 */}
                  <div className="parameter-row">
                    <div className="parameter">
                      <label>Industry</label>
                      <select
                        value={parameters.param7}
                        onChange={(e) => handleParameterChange('param7', e.target.value)}
                        className="select-input"
                      >
                        <option>ALL</option>
                        <option>Health</option>
                        <option>Retail</option>
                        <option>Manufacturing</option>
                      </select>
                    </div>

                    <div className="parameter">
                      <label>Customer</label>
                      <select
                        value={parameters.param4}
                        onChange={(e) => handleParameterChange('param4', e.target.value)}
                        className="select-input"
                      >
                        <option>ALL</option>
                        <option>CustomerA</option>
                        <option>CustomerB</option>
                        <option>CustomerC</option>
                      </select>
                    </div>
                    {/* <div className="parameter">
                      <label>Customer</label>
                      <input
                        type="text"
                        value={parameters.param4}
                        onChange={(e) => handleParameterChange('param4', e.target.value)}
                        className="text-input"
                      />
                    </div> */}
                    
                  </div>

                  {/* Parameter 1 */}
                  <div className="parameter">
                    <label>ADV in Thousands</label>
                    <div className="slider-container">
                      <input
                        type="range"
                        min="-1000"
                        max="1000"
                        value={parameters.param1}
                        onChange={(e) => handleParameterChange('param1', parseInt(e.target.value))}
                        className="slider"
                      />
                      <span className="value">{parameters.param1}</span>
                    </div>
                  </div>
                </div>
              </div>
              

               <div className="card">
                <h3>Operational Statistics</h3>
                <div className="chart-container">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={opeData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                       <Legend verticalAlign = "top" wrapperStyle={{ paddingBottom: "20px" }} />
                      <Line type="monotone" dataKey="Stops" stroke="#FAB80A" strokeWidth={2} />
                      <Line type="monotone" dataKey="Mileage" stroke="#301506" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

            </div>

            {/* Charts */}
            <div className="charts-area">
              {/* Graph 1 - Line Chart */}
              <div className="card">
                <h3>{rppTitle}</h3>
                <div className="chart-container">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={lineChartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                       <Legend verticalAlign = "top" wrapperStyle={{ paddingBottom: "20px" }} />
                      <Line type="monotone" dataKey="RPP" stroke="#FAB80A" strokeWidth={2} />
                      <Line type="monotone" dataKey="CPP" stroke="#301506" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Graph 2 - Bar Chart */}
              <div className="card">
                <h3>{revVolumeTitle}</h3>
                <div className="chart-container">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                     data={barChartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Legend verticalAlign = "top" wrapperStyle={{ paddingBottom: "20px" }}/>
                      <Bar dataKey="Revenue" fill="#FAB80A" />
                      <Bar dataKey="Cost" stackId="a" fill="black" />
                      <Bar dataKey="Profit" stackId="a" fill="green" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        )}
        
 
         {activeTab === 'agents' && 
         (
          <div className="agents-layout"
           style={{height:'100%',alignItems:'left',borderRadius: '25px', marginTop:"20px"}}>
             <h2 style={{alignItems:'left'}}>Agents In Action</h2>
             <Marquee
             speed={50}
             direction="up"
             pauseOnHover={true}
             
             play={true}
             style={{ 
              // height:'1100px', 
            marginTop:'-50px',
            //  marginBottom:"100px",
            
             marginLeft:'90px',
             backgroundColor:"#DFDBD7",
             borderRadius: '8px',
            }}
             >
              <AgentComp1/>
             </Marquee>
           
          </div>
        )}
      </div>

      {/* {selectedInsight && (
        <div className="modal-overlay" onClick={() => setSelectedInsight(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">{selectedInsight}</h3>
              <button className="close-btn" onClick={() => setSelectedInsight(null)}>×</button>
            </div>
            <div className="modal-body">
              <ul>
                {insightDetails[selectedInsight]?.map((detail, index) => (
                  <li key={index}>{detail}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )} */}
    </div>
  );
};

export default UPSDashboard;