
import React from "react";
import Marquee from "react-fast-marquee";
import AgentComp1 from "./AgentComp1";

function AgentPage() {
return (
    <div style={{ width: '80vw', height: '80vh', backgroundColor: 'lightblue' }}>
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
             
        <div style={{alignItems:'center'}}>
      
                <span style={{  alignItems:'center'}}>
                    <h3 style={{marginBottom:'20px'}}>Starting Weather Agent …….</h3>
                    <ul style={{marginBottom:'30px', padding:'0px',alignItems:'center', paddingLeft:'50px'}}>
                        <li>Sales looks good this week for Amazon</li>
                        <li>Sales looks little this week for SMB</li>
                        <li>High wind reduces visibility in Nevada</li>
                        <li>Snowstorm hits Anchorage region - power outages affect 20,000</li>
                        <li>High temperatures in central Texas: sixth straight day with high over 105 degrees F</li>
                    </ul>
                    </span> 
                
                <span style={{ marginLeft: "0px" }}>
                    <h3 style={{marginBottom:'20px'}}>Starting News Agent …………………….</h3>
                    <ul style={{marginBottom:'30px', padding:'0px',paddingLeft:'50px'}}>
                        <li>The US Bureau of Labor Statistics projects a 2% increase in the employment of truck drivers from 2019 to 2029</li>
                        <li>G20 Summit breakout sessions to start next week</li>
                        <li>Carriers shift from package size pricing to weight-based parcel pricing</li>
                        <li>Air shipping is not always faster than Truck due to regulatory changes</li>
                        <li>Changing mix of traditional logistics carriers and last mile carriers could influence delivery patterns</li>
                        <li>Orders being both bundled and split into multiple shipped packages improves delivery efficiency</li>
                        <li>International shipping prices continue to shift due to tariffs</li>
                        
                    </ul>
                    </span> 


                    <span style={{ marginLeft: "0px" }}>
                    <h3 style={{marginBottom:'20px'}}>Starting Industry Agent ………………………………………………………</h3>
                    <ul style={{marginBottom:'30px', padding:'0px',paddingLeft:'50px'}}>
                        <li>No relevant insights found</li>
                    </ul>
                    </span> 

                    <span style={{ marginLeft: "0px" }}>
                    <h3 style={{marginBottom:'20px'}}>Starting Nielsen Agent …..</h3>
                    <ul style={{marginBottom:'30px', padding:'0px',paddingLeft:'50px'}}>
                        <li>UPS market share up 5% in Small Package: competitors struggle to catch up</li> 
                        <li>New player in the logistics space: PackageNow product exceeds expectations in its first month volume</li>
                        <li>Weight- based pricing gains popularity among small shippers</li> 
                        <li>Residential customers report increase in porch pirating, shifting to hold at facility</li> 
                        <li>Small package shipping up 25% from last year's Independence Day weekend</li> 
                        <li>Logistics Industry-wide volume increased 7% in week preceding Independence Day</li>
                    </ul>
                    </span> 

                    <span style={{ paddingleft: "30px" }}>
                        <h3 style={{marginBottom:'20px'}}>Starting Sales Pipeline Agent ………</h3>
                        <ul style={{marginBottom:'30px', padding:'0px',paddingLeft:'50px'}}>
                            <li>Demand from Amazon increases 2% after 5 straight weeks of decline</li> 
                            <li>reshly contract adjusted 3% upward in recent negotiation</li>
                            <li>Home Improvement pipeline remains below 2019 Levels</li> 
                            <li>Contracts are up for renewal negotiations for 3 Large Retailers</li> 
                            <li>Amazon Prime Day expected to cause increased shipping volume next month</li> 
                            <li>In talks with flower distributors about Valentines Day 2026 planning</li>  
                        </ul>
                    </span> 
                    
                    <div style={{width:"1070px", marginBottom:'200px'}}>
                    <h4>Summary:</h4>
                    <p style={{marginLeft:"20px", whiteSpace:'wrap',marginTop:'10px'}}>
                        UPS gained 5% market share in small packages, and PackageNow exceeded launch expectations—key wins amid a 7% industry volume surge.
                        Amazon demand is rebounding, with Prime Day and Valentine's Day planning expected to drive further growth. 
                        Challenges include severe weather disruptions, rising porch piracy, 
                        and shifting pricing models, requiring strategic focus on customer experience and contract renewals.    
                    </p>
                    
                    </div>
            </div> 


        </Marquee>
           
    </div>
    )

}
export default AgentPage;
