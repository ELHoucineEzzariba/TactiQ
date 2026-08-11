import json,random,time,uuid
from dataclasses import dataclass
EVENT_TYPES=["pass","pass","pass","pass","ball_loss","recovery","duel","shot","foul","corner","pressing_action"]
@dataclass
class MatchState:
    match_id:str="match_001";minute:int=1;second:int=0;possession_team:str="raja"
    def tick(self):
        self.second+=random.randint(2,7)
        if self.second>=60:self.minute+=1;self.second-=60
def position():return {"x":round(random.uniform(4,96),1),"y":round(random.uniform(5,95),1)}
def create_event(state):
    typ=random.choice(EVENT_TYPES);team=state.possession_team
    if typ in {"ball_loss","foul"} and random.random()>.45:state.possession_team="wydad" if team=="raja" else "raja"
    return {"event_id":f"evt_{uuid.uuid4().hex[:10]}","match_id":state.match_id,"timestamp":state.minute*60+state.second,"period":1 if state.minute<=45 else 2,"team_id":team,"player_id":f"player_{random.randint(2,30)}","type":typ,"position":position(),"target_position":position() if typ=="pass" else None,"outcome":random.choice(["successful","successful","successful","failed"])}
if __name__=="__main__":
    s=MatchState();print("TactiQ simulator running. Ctrl+C to stop.")
    try:
        while s.minute<=90:
            s.tick();print(json.dumps(create_event(s)));time.sleep(random.uniform(.5,1.5))
    except KeyboardInterrupt:print("\nStopped.")
