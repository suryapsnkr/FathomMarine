from datetime import datetime

def parse_date(date_value):
    try:
        if isinstance(date_value, datetime):
            return date_value

        if isinstance(date_value, str) and date_value.strip():
            return datetime.fromisoformat(date_value.replace("Z", ""))

    except Exception:
        return None

    return None


def calculate_compliance(tasks, participation):
    total_tasks = len(tasks)

    completed_tasks = len([
        t for t in tasks if t.get("status") == "Completed"
    ])

    now = datetime.utcnow()

    overdue_tasks = len([
        t for t in tasks
        if parse_date(t.get("due_date")) and
        parse_date(t.get("due_date")) < now and
        t.get("status") != "Completed"
    ])

    task_compliance = (completed_tasks / total_tasks * 100) if total_tasks > 0 else 0

    total_participation = len(participation)

    attended = len([
        p for p in participation if p.get("attended") == True
    ])

    drill_compliance = (attended / total_participation * 100) if total_participation > 0 else 0

    overall = (task_compliance + drill_compliance) / 2 if total_participation > 0 else task_compliance

    return {
        "task_compliance": round(task_compliance, 2),
        "drill_compliance": round(drill_compliance, 2),
        "overall": round(overall, 2),
        "overdue_tasks": overdue_tasks,
        "missed_drills": 0
    }