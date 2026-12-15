from coverage import check,sets,D
import time,traceback
pending=set([1,2,3])
for _ in range(240):
 for n in list(pending):
  if (D.parent/(list(sets)[n-1]+'.verified.json')).exists():
   try:check(n)
   except Exception:traceback.print_exc()
   pending.remove(n)
 if not pending:break
 time.sleep(5)
