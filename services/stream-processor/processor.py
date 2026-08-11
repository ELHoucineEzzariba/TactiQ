"""PySpark/Kafka stream processor scaffold."""
def calculate_possession(home_events:int,away_events:int):
    total=home_events+away_events
    if total==0:return {"home":50.0,"away":50.0}
    home=round(home_events/total*100,1)
    return {"home":home,"away":round(100-home,1)}
if __name__=="__main__":print(calculate_possession(62,38))
