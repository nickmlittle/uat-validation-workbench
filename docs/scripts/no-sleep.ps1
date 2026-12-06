Add-Type -Namespace Win32 -Name Power -MemberDefinition '
[DllImport("kernel32.dll")]
public static extern uint SetThreadExecutionState(uint esFlags);
'

while ($true) {
    [Win32.Power]::SetThreadExecutionState(1) | Out-Null
    Start-Sleep -Seconds 30
}
