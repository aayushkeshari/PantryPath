# Cincinnati resource catalogue review

116 resource and program records; 27 have complete published interval schedules.

Reviewed December 2, 2026. Coverage: Cincinnati and Hamilton County, selected nearby programs (including IPM in Clermont County and LIFE in Loveland), and regional referral directories. This is broad coverage of the named source lists, not a claim to include every service or verify current operation by telephone.

## Inclusion and source priority

- Initial food-service inventory: Hamilton County Public Health's **Food Pantries & Meals by ZIP Code**, updated October 30, 2025, linked by Hamilton County's 513Relief food-assistance page.
- Additional leads: Cincinnati & Hamilton County Public Library community guide, Cincinnati Public Schools food resources, and the community pantry directory linked by UC.
- Direct provider pages override older directory addresses, schedules and requirements. Every record includes links and a date when it was reviewed online.
- Directory-only records remain useful contact leads but have **unknown machine-readable hours**, unknown eligibility/access attributes, and an explicit confirmation notice. A review date does not mean provider verification.
- Food banks and rescue organizations that distribute through partners are distinguished from walk-in pantries. Administrative, donation and retail hours are not treated as free-food service hours.
- Mobile pantries and library meal programs are linked to their maintained location lists, rather than assigning every rotating service to an office address.
- No pantry availability, phone confirmation, accessibility claim, travel duration or participant research was invented.

## Conflicts resolved or exposed

| Service | Finding and treatment |
| --- | --- |
| UC Bearcats Pantry | Current Dean of Students page lists Thursday opening at 10:30 am; legacy page says 9:30 am. Use later opening, show discrepancy, include December special hours and holiday break. Fall schedule expires December 17. |
| The Caring Place | Provider lists 5950 Montgomery Road; several directories show 6312 Kennedy Avenue. Use provider address. |
| SEM | Provider lists 2020 Beechmont Avenue; county PDF has older address. Use provider address and appointment requirement. |
| LIFE | Provider lists 677 Loveland Madeira Road; older guide has 541. Support page says evening start 4:30 pm, contact page 4 pm. Use 4:30 and disclose discrepancy. |
| Tikkun Farm | Current provider lists Friday/Saturday, unlike older Tuesday entries. Directions lead first to Hilltop Plaza for line number, not the farm parking lot. |
| CAIN | Distinguish line-open time, shopping time and last admission. Accessible pantry route requires staff assistance around lobby stairs. |
| Our Daily Bread | Distinguish dining-room cutoff (11:30), takeaway cutoff (11:45), and social-center/office hours. |
| City Gospel Mission | Only dinner is publicly offered; breakfast/lunch are for shelter residents. End time not published, so no invented time interval. |
| IPM | Separate market and drive-through listings. Inconsistent Monday-evening recurrence is not used by time filters. |
| CAP | Current service page hours replace older directory hours. Telephone intake, not a walk-in shelter or rental assistance service. |
| La Soupe | Provider explicitly does not give food directly to individuals. Listed as a partner network, with no pickup address or food-service schedule. |
| New Emmanuel | Provider gives Warren Avenue and a phone number; library says Warren Road. Use the provider address, while current pantry service stays unconfirmed. |
| Cincy Freeze & Feed | Correct Hartwell spelling using the city facility page and include Winton Hills from the current program location list. Do not infer food stock from recreation-center hours. |
| Western Hills Church of Christ | Street suffix/location uncertain in the directory. No map destination is exposed until confirmed. |
| Zion Baptist Church | County PDF marked meal services temporarily suspended in October 2025. Excluded from active suggestions pending current evidence; see the original source for historical listing. |

## Maintenance

Edit `scripts/build-resources.py`, retain the exact supporting URL and observed details, run it to regenerate `dist/data.js` and `dist/docs/resource-sources.json`, then run tests. Do not infer `false` from a missing requirement. Refresh schedules at least every 90 days; expired schedules are hidden from automatic time matching. Keep dated holiday exceptions and monthly recurrence rules explicit. An unknown schedule allows a contact reminder, not an assertion that a service is open.

The original fictional directory was replaced. Old sample plans remain in a separate browser-storage key and can be exported from the guide. No old sample plan is silently assigned to a real provider.
