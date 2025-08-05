from datetime import date, datetime, time, timedelta
from ortools.sat.python import cp_model
from .. import db
from ..models.service import Service
from ..models.appointment import Appointment
from ..models.branch import Branch 

BRANCH_OPERATING_HOURS = {
    "start_time": time(9, 0),
    "end_time": time(17, 0),
    "break_start": time(12, 0),
    "break_end": time(13, 0)
}

class AppointmentSolutionCallback(cp_model.CpSolverSolutionCallback):
    def __init__(self, start_var):
        cp_model.CpSolverSolutionCallback.__init__(self)
        self._start_var = start_var
        self.solutions = []

    def on_solution_callback(self):
        start_minute = self.Value(self._start_var)
        slot_time = (datetime.min + timedelta(minutes=start_minute)).time()
        self.solutions.append(slot_time.strftime('%I:%M %p'))

def find_available_slots(branch_id: str, service_id: str, requested_date: date) -> list:
    try:
        service = Service.query.get(service_id)
        if not service: return []

        service_duration = service.duration_minutes
        workers_count = 5
        
        day_start_min = BRANCH_OPERATING_HOURS['start_time'].hour * 60
        day_end_min = BRANCH_OPERATING_HOURS['end_time'].hour * 60
        break_start_min = BRANCH_OPERATING_HOURS['break_start'].hour * 60
        break_end_min = BRANCH_OPERATING_HOURS['break_end'].hour * 60

        model = cp_model.CpModel()

        existing_appointments = Appointment.query.filter(
            Appointment.branch_id == branch_id,
            Appointment.appointment_date == requested_date,
            Appointment.status != 'cancelled'
        ).all()
        
        all_intervals = []
        for appt in existing_appointments:
            start_min = appt.appointment_time.hour * 60 + appt.appointment_time.minute
            duration = appt.service.duration_minutes
            end_min = start_min + duration
            all_intervals.append(
                model.NewFixedSizeIntervalVar(start_min, duration, f'appt_{appt.id}')
            )

        domain = cp_model.Domain.FromIntervals(
            [[day_start_min, break_start_min - service_duration],
             [break_end_min, day_end_min - service_duration]]
        )
        start_var = model.NewIntVarFromDomain(domain, 'new_appt_start')
        end_var = model.NewIntVar(day_start_min, day_end_min, 'new_appt_end')
        new_appt_interval = model.NewIntervalVar(start_var, service_duration, end_var, 'new_appt')
        all_intervals.append(new_appt_interval)
        
        model.AddCumulative(all_intervals, [1] * len(all_intervals), workers_count)

        solver = cp_model.CpSolver()
        solution_callback = AppointmentSolutionCallback(start_var)
        solver.parameters.enumerate_all_solutions = True
        status = solver.Solve(model, solution_callback)
        
        if status == cp_model.OPTIMAL or status == cp_model.FEASIBLE:
            return sorted(list(set(solution_callback.solutions)), key=lambda x: datetime.strptime(x, '%I:%M %p'))

        return []

    except Exception as e:
        print(f"Error finding slots with OR-Tools: {e}")
        return []
